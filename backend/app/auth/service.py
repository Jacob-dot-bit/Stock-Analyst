"""Login, sessions, password resets and service tokens.

Everything here takes the SQLAlchemy session it works on, so the API and the
command line (``python -m app.auth``) share the same code and tests can run it
on an in-memory database.
"""

from __future__ import annotations

import hashlib
import secrets
from dataclasses import dataclass
from datetime import UTC, datetime, timedelta

from sqlalchemy import delete, func, select
from sqlalchemy.orm import Session

from app.auth import passwords, totp
from app.auth.models import AuthAccount, AuthRecoveryCode, AuthServiceToken, AuthSession
from app.config import get_settings

SCOPES = ("read", "write")
READ_METHODS = frozenset({"GET", "HEAD", "OPTIONS"})

#: A session's last visit is written at most this often, so browsing doesn't
#: turn every request into a database write.
_TOUCH_EVERY = timedelta(minutes=10)


def _now() -> datetime:
    return datetime.now(UTC)


def _aware(value: datetime | None) -> datetime | None:
    """SQLite hands datetimes back without their timezone; they are all UTC."""
    if value is None or value.tzinfo is not None:
        return value
    return value.replace(tzinfo=UTC)


def _hash_token(token: str) -> str:
    return hashlib.sha256(token.encode("utf-8")).hexdigest()


# --- The account -------------------------------------------------------------


def get_account(db: Session) -> AuthAccount | None:
    return db.scalars(select(AuthAccount).order_by(AuthAccount.id)).first()


def set_password(db: Session, username: str, password: str) -> AuthAccount:
    """Create the account or change its name and password.

    Every open session is closed: a password change must log out a browser
    that may have been left logged in somewhere.
    """
    if len(password) < passwords.MIN_PASSWORD_LENGTH:
        raise ValueError(f"password must be at least {passwords.MIN_PASSWORD_LENGTH} characters")
    username = username.strip()
    if not username:
        raise ValueError("username must not be empty")
    account = get_account(db)
    if account is None:
        account = AuthAccount(username=username, password_hash="")
        db.add(account)
    account.username = username
    account.password_hash = passwords.hash_password(password)
    account.failed_attempts = 0
    account.locked_until = None
    account.updated_at = _now()
    db.execute(delete(AuthSession))
    db.commit()
    return account


def start_totp(db: Session) -> str:
    """Give the account a new TOTP secret, not yet required at login.

    ``confirm_totp`` turns it on once a code from the app has been checked, so
    a mistyped secret can't lock the user out.
    """
    account = get_account(db)
    if account is None:
        raise ValueError("set a password first")
    account.totp_secret = totp.new_secret()
    account.totp_enabled = False
    account.totp_last_step = None
    db.commit()
    return account.totp_secret


def confirm_totp(db: Session, code: str) -> bool:
    account = get_account(db)
    if account is None or not account.totp_secret:
        return False
    step = totp.matching_step(account.totp_secret, code)
    if step is None:
        return False
    account.totp_enabled = True
    account.totp_last_step = step
    db.execute(delete(AuthSession))
    db.commit()
    return True


def disable_totp(db: Session) -> None:
    account = get_account(db)
    if account is not None:
        account.totp_enabled = False
        account.totp_secret = None
        account.totp_last_step = None
        db.commit()


# --- Login -------------------------------------------------------------------


class LoginError(Exception):
    """A refused login. ``code`` is a message code for the client."""

    def __init__(self, code: str, retry_after: int | None = None):
        super().__init__(code)
        self.code = code
        self.retry_after = retry_after


INVALID_CREDENTIALS = "auth.invalidCredentials"
INVALID_RECOVERY = "auth.invalidRecovery"
WRONG_PASSWORD = "auth.wrongPassword"
PASSWORD_TOO_SHORT = "auth.passwordTooShort"
TOTP_REQUIRED = "auth.totpRequired"
LOCKED = "auth.locked"
NOT_CONFIGURED = "auth.notConfigured"


def _check_not_locked(account: AuthAccount) -> None:
    locked_until = _aware(account.locked_until)
    if locked_until is not None and locked_until > _now():
        raise LoginError(LOCKED, retry_after=int((locked_until - _now()).total_seconds()) + 1)


def _register_failure(db: Session, account: AuthAccount) -> None:
    settings = get_settings()
    account.failed_attempts = (account.failed_attempts or 0) + 1
    if account.failed_attempts >= settings.auth_max_failures:
        account.locked_until = _now() + timedelta(minutes=settings.auth_lockout_minutes)
        account.failed_attempts = 0
    db.commit()


def login(db: Session, username: str, password: str, code: str | None) -> str:
    """Check the credentials and open a session. Returns the session token.

    Raises ``LoginError``. A wrong name, a wrong password and a wrong code all
    give the same answer and all count towards the lockout. A right password
    without a code (TOTP on) only asks for the code and counts nothing.
    """
    account = get_account(db)
    if account is None:
        raise LoginError(NOT_CONFIGURED)
    _check_not_locked(account)

    name_ok = secrets.compare_digest(username.strip().encode(), account.username.encode())
    password_ok = passwords.verify_password(password, account.password_hash)
    if not (name_ok and password_ok):
        _register_failure(db, account)
        raise LoginError(INVALID_CREDENTIALS)

    if account.totp_enabled and account.totp_secret:
        if not code:
            raise LoginError(TOTP_REQUIRED)
        step = totp.matching_step(account.totp_secret, code)
        if step is None or (account.totp_last_step is not None and step <= account.totp_last_step):
            _register_failure(db, account)
            raise LoginError(INVALID_CREDENTIALS)
        account.totp_last_step = step

    account.failed_attempts = 0
    account.locked_until = None
    return _open_session(db)


def _open_session(db: Session) -> str:
    settings = get_settings()
    token = secrets.token_urlsafe(32)
    now = _now()
    db.add(
        AuthSession(
            token_hash=_hash_token(token),
            created_at=now,
            last_seen_at=now,
            expires_at=now + timedelta(days=settings.auth_session_max_days),
        )
    )
    db.commit()
    return token


def check_session(db: Session, token: str | None) -> bool:
    """True if ``token`` is a live session; refreshes its last visit."""
    if not token:
        return False
    session = db.get(AuthSession, _hash_token(token))
    if session is None:
        return False
    now = _now()
    idle_limit = timedelta(days=get_settings().auth_session_idle_days)
    last_seen = _aware(session.last_seen_at)
    if _aware(session.expires_at) <= now or last_seen + idle_limit <= now:
        db.delete(session)
        db.commit()
        return False
    if now - last_seen >= _TOUCH_EVERY:
        session.last_seen_at = now
        db.commit()
    return True


def logout(db: Session, token: str | None) -> None:
    if token:
        db.execute(delete(AuthSession).where(AuthSession.token_hash == _hash_token(token)))
        db.commit()


def logout_everywhere(db: Session) -> int:
    count = db.execute(delete(AuthSession)).rowcount or 0
    db.commit()
    return count


# --- Recovery codes and password changes ------------------------------------

#: Codes per batch. Each one works once; a new batch replaces the old one.
RECOVERY_CODE_COUNT = 10
_RECOVERY_ALPHABET = "abcdefghijklmnopqrstuvwxyz234567"  # base32, lowercase


def _normalize_recovery_code(code: str) -> str:
    """What the user typed, without case, spaces or dashes."""
    return "".join(c for c in code.lower() if c.isalnum())


def _new_recovery_code() -> str:
    # 16 base32 characters = 80 random bits, shown as four groups of four.
    raw = "".join(secrets.choice(_RECOVERY_ALPHABET) for _ in range(16))
    return "-".join(raw[i : i + 4] for i in range(0, 16, 4))


def generate_recovery_codes(db: Session) -> list[str]:
    """Replace every recovery code with a new batch. Returns them, once."""
    if get_account(db) is None:
        raise ValueError("set a password first")
    codes = [_new_recovery_code() for _ in range(RECOVERY_CODE_COUNT)]
    db.execute(delete(AuthRecoveryCode))
    now = _now()
    for code in codes:
        db.add(AuthRecoveryCode(code_hash=_hash_token(_normalize_recovery_code(code)), created_at=now))
    db.commit()
    return codes


def recovery_codes_left(db: Session) -> int:
    query = select(func.count()).select_from(AuthRecoveryCode).where(AuthRecoveryCode.used_at.is_(None))
    return db.scalar(query) or 0


def _unused_recovery_code(db: Session, code: str) -> AuthRecoveryCode | None:
    normalized = _normalize_recovery_code(code)
    if len(normalized) != 16:
        return None
    row = db.scalars(
        select(AuthRecoveryCode).where(AuthRecoveryCode.code_hash == _hash_token(normalized))
    ).first()
    if row is None or row.used_at is not None:
        return None
    return row


def reset_password(
    db: Session, username: str, recovery_code: str, new_password: str, code: str | None
) -> str:
    """Set a new password without the old one. Returns a new session token.

    Asks for the name and one unused recovery code, plus the 6-digit code when
    it is on: the recovery code alone is not enough on an account protected by
    a phone. Failures count towards the same lockout as the login; a right
    recovery code without the 6-digit code only asks for it and counts
    nothing, as the login does. On success the code is used up and every other
    session is closed.
    """
    account = get_account(db)
    if account is None:
        raise LoginError(NOT_CONFIGURED)
    _check_not_locked(account)
    # Checked before anything secret, so a too-short password costs no attempt.
    if len(new_password) < passwords.MIN_PASSWORD_LENGTH:
        raise LoginError(PASSWORD_TOO_SHORT)

    name_ok = secrets.compare_digest(username.strip().encode(), account.username.encode())
    row = _unused_recovery_code(db, recovery_code)
    if not name_ok or row is None:
        _register_failure(db, account)
        raise LoginError(INVALID_RECOVERY)

    if account.totp_enabled and account.totp_secret:
        if not code:
            raise LoginError(TOTP_REQUIRED)
        step = totp.matching_step(account.totp_secret, code)
        if step is None or (account.totp_last_step is not None and step <= account.totp_last_step):
            _register_failure(db, account)
            raise LoginError(INVALID_RECOVERY)
        account.totp_last_step = step

    row.used_at = _now()
    set_password(db, account.username, new_password)
    return _open_session(db)


def _check_current_password(db: Session, current_password: str) -> AuthAccount:
    account = get_account(db)
    if account is None:
        raise LoginError(NOT_CONFIGURED)
    _check_not_locked(account)
    if not passwords.verify_password(current_password, account.password_hash):
        _register_failure(db, account)
        raise LoginError(WRONG_PASSWORD)
    if account.failed_attempts:
        account.failed_attempts = 0
        db.commit()
    return account


def change_password(db: Session, current_password: str, new_password: str) -> str:
    """Change the password of a logged-in user. Returns a new session token.

    The current password is asked again, so a browser left open can't be used
    to take the account. Every session is closed, this one included; the
    caller gets a fresh one so it stays logged in.
    """
    if len(new_password) < passwords.MIN_PASSWORD_LENGTH:
        raise LoginError(PASSWORD_TOO_SHORT)
    account = _check_current_password(db, current_password)
    set_password(db, account.username, new_password)
    return _open_session(db)


def regenerate_recovery_codes(db: Session, current_password: str) -> list[str]:
    """New recovery codes for a logged-in user who types the password again."""
    _check_current_password(db, current_password)
    return generate_recovery_codes(db)


# --- Service tokens ----------------------------------------------------------


@dataclass(frozen=True)
class ServiceCaller:
    name: str
    scope: str

    def allows(self, method: str) -> bool:
        return self.scope == "write" or method.upper() in READ_METHODS


def add_service_token(db: Session, name: str, scope: str) -> str:
    """Create (or replace) the token called ``name``. Returns it, once."""
    if scope not in SCOPES:
        raise ValueError(f"scope must be one of {', '.join(SCOPES)}")
    name = name.strip()
    if not name or len(name) > 64:
        raise ValueError("name must be 1 to 64 characters")
    token = "sat_" + secrets.token_urlsafe(32)
    existing = db.get(AuthServiceToken, name)
    if existing is not None:
        db.delete(existing)
        db.flush()
    db.add(AuthServiceToken(name=name, token_hash=_hash_token(token), scope=scope, created_at=_now()))
    db.commit()
    return token


def revoke_service_token(db: Session, name: str) -> bool:
    count = db.execute(delete(AuthServiceToken).where(AuthServiceToken.name == name)).rowcount
    db.commit()
    return bool(count)


def list_service_tokens(db: Session) -> list[AuthServiceToken]:
    return list(db.scalars(select(AuthServiceToken).order_by(AuthServiceToken.name)))


def check_service_token(db: Session, token: str | None) -> ServiceCaller | None:
    if not token:
        return None
    row = db.scalars(select(AuthServiceToken).where(AuthServiceToken.token_hash == _hash_token(token))).first()
    if row is None:
        return None
    now = _now()
    last_used = _aware(row.last_used_at)
    if last_used is None or now - last_used >= _TOUCH_EVERY:
        row.last_used_at = now
        db.commit()
    return ServiceCaller(name=row.name, scope=row.scope)
