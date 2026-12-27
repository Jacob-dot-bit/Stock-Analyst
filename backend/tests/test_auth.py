"""Login, sessions, service tokens and the check run before every route."""

from __future__ import annotations

import asyncio
from datetime import UTC, datetime, timedelta

import httpx
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.auth import passwords, service, totp
from app.auth.dependency import CSRF_HEADER, CSRF_VALUE, SESSION_COOKIE
from app.auth.models import AuthAccount, AuthRecoveryCode, AuthSession
from app.config import get_settings
from app.db import Base, get_db
from app.main import app

USER = "jakub"
PASSWORD = "un mot de passe assez long"


@pytest.fixture
def db_factory():
    engine = create_engine("sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool)
    Base.metadata.create_all(engine)
    return sessionmaker(bind=engine, autoflush=False, expire_on_commit=False)


@pytest.fixture
def auth_on(monkeypatch):
    monkeypatch.setenv("AUTH_REQUIRED", "true")
    monkeypatch.setenv("AUTH_FAILURE_DELAY_S", "0")
    get_settings.cache_clear()
    yield
    get_settings.cache_clear()


@pytest.fixture
def client(db_factory):
    def override_get_db():
        session = db_factory()
        try:
            yield session
        finally:
            session.close()

    app.dependency_overrides[get_db] = override_get_db
    # https: the session cookie is Secure, and the client only sends it back over https.
    with TestClient(app, base_url="https://testserver") as test_client:
        yield test_client
    app.dependency_overrides.clear()


@pytest.fixture
def account(db_factory):
    with db_factory() as db:
        service.set_password(db, USER, PASSWORD)


def _login(client, **overrides):
    body = {"username": USER, "password": PASSWORD} | overrides
    return client.post("/api/auth/login", json=body)


class TestPasswords:
    def test_round_trip(self):
        stored = passwords.hash_password("correct horse battery")
        assert stored.startswith("scrypt$")
        assert passwords.verify_password("correct horse battery", stored)
        assert not passwords.verify_password("correct horse batterY", stored)

    def test_same_password_gives_different_hashes(self):
        assert passwords.hash_password("x" * 12) != passwords.hash_password("x" * 12)

    def test_garbage_hash_is_refused_not_raised(self):
        assert not passwords.verify_password("anything", "not-a-hash")

    def test_short_password_is_refused(self, db_factory):
        with db_factory() as db, pytest.raises(ValueError):
            service.set_password(db, USER, "short")


class TestTotp:
    # RFC 6238 appendix B, SHA-1 test vectors (8 digits there; the last 6 here).
    SECRET = "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ"  # base32 of "12345678901234567890"

    @pytest.mark.parametrize(
        ("when", "expected"),
        [(59, "287082"), (1111111109, "081804"), (1234567890, "005924"), (2000000000, "279037")],
    )
    def test_rfc_vectors(self, when, expected):
        assert totp.code_for(self.SECRET, now=when) == expected

    def test_window_is_one_step_each_side(self):
        now = 1_700_000_000
        assert totp.matching_step(self.SECRET, totp.code_for(self.SECRET, now - 30), now) is not None
        assert totp.matching_step(self.SECRET, totp.code_for(self.SECRET, now + 30), now) is not None
        assert totp.matching_step(self.SECRET, totp.code_for(self.SECRET, now - 90), now) is None

    def test_malformed_codes(self):
        assert totp.matching_step(self.SECRET, "12345") is None
        assert totp.matching_step(self.SECRET, "abcdef") is None


class TestRequiredMode:
    def test_api_refused_without_session(self, client, account, auth_on):
        response = client.get("/api/portfolio")
        assert response.status_code == 401
        assert response.json()["detail"] == "auth.required"

    def test_login_sets_a_strict_secure_httponly_cookie(self, client, account, auth_on):
        response = _login(client)
        assert response.status_code == 204
        cookie = response.headers["set-cookie"].lower()
        for attribute in ("httponly", "secure", "samesite=strict", "path=/"):
            assert attribute in cookie

    def test_session_opens_the_api(self, client, account, auth_on):
        _login(client)
        assert client.get("/api/portfolio").status_code == 200
        me = client.get("/api/auth/me").json()
        assert me == {"username": USER, "via": "session", "totp_enabled": False, "recovery_codes_left": 0}

    def test_wrong_password_and_wrong_name_look_the_same(self, client, account, auth_on):
        a = _login(client, password="pas le bon mot de passe")
        b = _login(client, username="quelquun")
        assert a.status_code == b.status_code == 401
        assert a.json() == b.json() == {"detail": "auth.invalidCredentials"}

    def test_lockout_after_five_failures(self, client, account, auth_on):
        for _ in range(5):
            assert _login(client, password="mauvais mot de passe").status_code == 401
        locked = _login(client)  # even the right password
        assert locked.status_code == 429
        assert locked.json()["detail"] == "auth.locked"
        assert int(locked.headers["retry-after"]) > 0

    def test_lockout_ends(self, client, account, auth_on, db_factory):
        for _ in range(5):
            _login(client, password="mauvais mot de passe")
        with db_factory() as db:
            db.get(AuthAccount, 1).locked_until = datetime.now(UTC) - timedelta(seconds=1)
            db.commit()
        assert _login(client).status_code == 204

    def test_success_resets_the_failure_count(self, client, account, auth_on):
        for _ in range(4):
            _login(client, password="mauvais mot de passe")
        assert _login(client).status_code == 204
        for _ in range(4):
            _login(client, password="mauvais mot de passe")
        assert _login(client).status_code == 204

    def test_logout_ends_the_session(self, client, account, auth_on):
        _login(client)
        token = client.cookies.get(SESSION_COOKIE)
        assert client.post("/api/auth/logout").status_code == 204
        client.cookies.set(SESSION_COOKIE, token)  # an old copy of the cookie
        assert client.get("/api/portfolio").status_code == 401

    def test_idle_session_expires(self, client, account, auth_on, db_factory):
        _login(client)
        with db_factory() as db:
            session = db.query(AuthSession).one()
            session.last_seen_at = datetime.now(UTC) - timedelta(days=7, minutes=1)
            db.commit()
        assert client.get("/api/portfolio").status_code == 401

    def test_session_has_an_absolute_end(self, client, account, auth_on, db_factory):
        _login(client)
        with db_factory() as db:
            db.query(AuthSession).one().expires_at = datetime.now(UTC) - timedelta(seconds=1)
            db.commit()
        assert client.get("/api/portfolio").status_code == 401

    def test_password_change_closes_sessions(self, client, account, auth_on, db_factory):
        _login(client)
        with db_factory() as db:
            service.set_password(db, USER, "un autre mot de passe long")
        assert client.get("/api/portfolio").status_code == 401

    def test_write_with_session_needs_the_csrf_header(self, client, account, auth_on):
        _login(client)
        refused = client.post("/api/journal", json={})
        assert refused.status_code == 403
        assert refused.json()["detail"] == "auth.csrfHeaderMissing"
        passed = client.post("/api/journal", json={}, headers={CSRF_HEADER: CSRF_VALUE})
        assert passed.status_code not in (401, 403)

    def test_no_account_yet(self, client, auth_on):
        assert _login(client).status_code == 503

    def test_status_is_readable_before_login(self, client, account, auth_on):
        response = client.get("/api/auth/status")
        assert response.status_code == 200
        assert response.json() == {"required": True, "configured": True}


class TestTotpLogin:
    @pytest.fixture
    def secret(self, db_factory, account):
        with db_factory() as db:
            secret = service.start_totp(db)
            # Confirm with the previous step's code, so the current one is still unused.
            assert service.confirm_totp(db, totp.code_for(secret, now=datetime.now(UTC).timestamp() - 30))
        return secret

    def test_password_alone_asks_for_the_code(self, client, secret, auth_on):
        response = _login(client)
        assert response.status_code == 401
        assert response.json()["detail"] == "auth.totpRequired"
        assert client.get("/api/portfolio").status_code == 401

    def test_right_code_logs_in(self, client, secret, auth_on):
        assert _login(client, code=totp.code_for(secret)).status_code == 204
        assert client.get("/api/auth/me").json()["totp_enabled"] is True

    def test_wrong_code_counts_as_a_failure(self, client, secret, auth_on):
        wrong = "000000" if totp.code_for(secret) != "000000" else "111111"
        for _ in range(5):
            assert _login(client, code=wrong).status_code == 401
        assert _login(client, code=totp.code_for(secret)).status_code == 429

    def test_a_code_works_only_once(self, client, secret, auth_on):
        code = totp.code_for(secret)
        assert _login(client, code=code).status_code == 204
        client.cookies.clear()
        assert _login(client, code=code).status_code == 401

    def test_unconfirmed_secret_is_not_required(self, client, db_factory, account, auth_on):
        with db_factory() as db:
            service.start_totp(db)
        assert _login(client).status_code == 204


NEW_PASSWORD = "un tout nouveau mot de passe"
CSRF = {CSRF_HEADER: CSRF_VALUE}


def _reset(client, recovery_code, **overrides):
    body = {"username": USER, "recovery_code": recovery_code, "new_password": NEW_PASSWORD} | overrides
    return client.post("/api/auth/reset-password", json=body)


class TestRecoveryCodes:
    @pytest.fixture
    def codes(self, db_factory, account):
        with db_factory() as db:
            return service.generate_recovery_codes(db)

    def test_batch_of_ten_distinct_codes(self, codes, db_factory):
        assert len(codes) == len(set(codes)) == 10
        for code in codes:
            groups = code.split("-")
            assert [len(g) for g in groups] == [4, 4, 4, 4]
        with db_factory() as db:
            assert service.recovery_codes_left(db) == 10
            stored = {row.code_hash for row in db.query(AuthRecoveryCode)}
        assert not any(code in stored or code.replace("-", "") in stored for code in codes)

    def test_new_batch_replaces_the_old_one(self, client, codes, db_factory, auth_on):
        with db_factory() as db:
            service.generate_recovery_codes(db)
        assert _reset(client, codes[0]).status_code == 401

    def test_no_codes_before_an_account(self, db_factory):
        with db_factory() as db, pytest.raises(ValueError):
            service.generate_recovery_codes(db)


class TestForgottenPassword:
    @pytest.fixture
    def codes(self, db_factory, account):
        with db_factory() as db:
            return service.generate_recovery_codes(db)

    def test_recovery_code_sets_a_new_password_and_logs_in(self, client, codes, auth_on):
        response = _reset(client, codes[0])
        assert response.status_code == 204
        assert "httponly" in response.headers["set-cookie"].lower()
        assert client.get("/api/portfolio").status_code == 200
        assert client.get("/api/auth/me").json()["recovery_codes_left"] == 9
        client.cookies.clear()
        assert _login(client).status_code == 401
        assert _login(client, password=NEW_PASSWORD).status_code == 204

    def test_route_is_reachable_without_session(self, client, codes, auth_on):
        assert _reset(client, "aaaa-bbbb-cccc-dddd").json()["detail"] == "auth.invalidRecovery"

    def test_code_is_typed_loosely(self, client, codes, auth_on):
        assert _reset(client, codes[0].replace("-", " ").upper()).status_code == 204

    def test_a_code_works_only_once(self, client, codes, auth_on):
        assert _reset(client, codes[0]).status_code == 204
        client.cookies.clear()
        assert _reset(client, codes[0], new_password="encore un autre mot de passe").status_code == 401

    def test_closes_every_other_session(self, client, codes, auth_on):
        _login(client)
        old = client.cookies.get(SESSION_COOKIE)
        client.cookies.clear()
        assert _reset(client, codes[0]).status_code == 204
        client.cookies.clear()
        client.cookies.set(SESSION_COOKIE, old)
        assert client.get("/api/portfolio").status_code == 401

    def test_wrong_name_and_wrong_code_look_the_same(self, client, codes, auth_on):
        a = _reset(client, codes[0], username="quelquun")
        b = _reset(client, "aaaa-bbbb-cccc-dddd")
        assert a.status_code == b.status_code == 401
        assert a.json() == b.json() == {"detail": "auth.invalidRecovery"}

    def test_guesses_share_the_login_lockout(self, client, codes, auth_on):
        for _ in range(3):
            _reset(client, "aaaa-bbbb-cccc-dddd")
        for _ in range(2):
            _login(client, password="mauvais mot de passe")
        assert _reset(client, codes[0]).status_code == 429
        assert _login(client).status_code == 429

    def test_short_password_costs_no_attempt(self, client, codes, auth_on, db_factory):
        response = _reset(client, codes[0], new_password="court")
        assert response.status_code == 400
        assert response.json()["detail"] == "auth.passwordTooShort"
        with db_factory() as db:
            assert db.get(AuthAccount, 1).failed_attempts == 0
            assert service.recovery_codes_left(db) == 10

    def test_no_account_yet(self, client, auth_on):
        assert _reset(client, "aaaa-bbbb-cccc-dddd").status_code == 503


class TestForgottenPasswordWithTotp:
    @pytest.fixture
    def setup(self, db_factory, account):
        with db_factory() as db:
            secret = service.start_totp(db)
            assert service.confirm_totp(db, totp.code_for(secret, now=datetime.now(UTC).timestamp() - 30))
            return secret, service.generate_recovery_codes(db)

    def test_recovery_code_alone_asks_for_the_6_digit_code(self, client, setup, auth_on, db_factory):
        _, codes = setup
        response = _reset(client, codes[0])
        assert response.status_code == 401
        assert response.json()["detail"] == "auth.totpRequired"
        with db_factory() as db:
            assert service.recovery_codes_left(db) == 10
            assert db.get(AuthAccount, 1).failed_attempts == 0

    def test_both_codes_reset(self, client, setup, auth_on):
        secret, codes = setup
        assert _reset(client, codes[0], code=totp.code_for(secret)).status_code == 204
        assert client.get("/api/portfolio").status_code == 200

    def test_wrong_6_digit_code_counts_and_keeps_the_recovery_code(self, client, setup, auth_on, db_factory):
        secret, codes = setup
        wrong = "000000" if totp.code_for(secret) != "000000" else "111111"
        assert _reset(client, codes[0], code=wrong).json()["detail"] == "auth.invalidRecovery"
        with db_factory() as db:
            assert db.get(AuthAccount, 1).failed_attempts == 1
            assert service.recovery_codes_left(db) == 10

    def test_totp_stays_on_after_reset(self, client, setup, auth_on):
        secret, codes = setup
        _reset(client, codes[0], code=totp.code_for(secret))
        client.cookies.clear()
        assert _login(client, password=NEW_PASSWORD).json()["detail"] == "auth.totpRequired"


class TestChangePassword:
    @pytest.fixture
    def logged_in(self, client, account, auth_on):
        assert _login(client).status_code == 204

    def _change(self, client, current=PASSWORD, new=NEW_PASSWORD, **kwargs):
        body = {"current_password": current, "new_password": new}
        return client.post("/api/auth/change-password", json=body, headers=kwargs.get("headers", CSRF))

    def test_change_keeps_this_browser_logged_in(self, client, logged_in):
        old = client.cookies.get(SESSION_COOKIE)
        assert self._change(client).status_code == 204
        assert client.cookies.get(SESSION_COOKIE) != old
        assert client.get("/api/portfolio").status_code == 200
        client.cookies.clear()
        assert _login(client, password=NEW_PASSWORD).status_code == 204

    def test_closes_the_other_sessions(self, client, logged_in):
        old = client.cookies.get(SESSION_COOKIE)
        self._change(client)
        client.cookies.clear()
        client.cookies.set(SESSION_COOKIE, old)
        assert client.get("/api/portfolio").status_code == 401

    def test_wrong_current_password_counts(self, client, logged_in, db_factory):
        response = self._change(client, current="pas le bon mot de passe")
        assert response.status_code == 400
        assert response.json()["detail"] == "auth.wrongPassword"
        with db_factory() as db:
            assert db.get(AuthAccount, 1).failed_attempts == 1

    def test_needs_the_csrf_header(self, client, logged_in):
        assert self._change(client, headers={}).status_code == 403

    def test_not_for_service_tokens(self, client, account, auth_on, db_factory):
        with db_factory() as db:
            token = service.add_service_token(db, "hermes-gate", "write")
        body = {"current_password": PASSWORD, "new_password": NEW_PASSWORD}
        headers = {"Authorization": f"Bearer {token}"}
        response = client.post("/api/auth/change-password", json=body, headers=headers)
        assert response.status_code == 403
        assert response.json()["detail"] == "auth.sessionOnly"
        response = client.post("/api/auth/recovery-codes", json={"current_password": PASSWORD}, headers=headers)
        assert response.status_code == 403

    def test_needs_a_session(self, client, account, auth_on):
        assert self._change(client).status_code == 401


class TestRecoveryCodesFromTheBrowser:
    def test_new_batch_needs_the_password(self, client, account, auth_on):
        _login(client)
        wrong = client.post("/api/auth/recovery-codes", json={"current_password": "faux mot de passe"}, headers=CSRF)
        assert wrong.status_code == 400
        response = client.post("/api/auth/recovery-codes", json={"current_password": PASSWORD}, headers=CSRF)
        assert response.status_code == 200
        assert response.headers["cache-control"] == "no-store"
        assert len(response.json()["codes"]) == 10
        assert client.get("/api/auth/me").json()["recovery_codes_left"] == 10


class TestCliRecoveryCodes:
    def test_prints_the_codes(self, db_factory, account, monkeypatch, capsys):
        from app.auth import __main__ as cli

        monkeypatch.setattr(cli, "SessionLocal", db_factory)
        monkeypatch.setattr(cli, "init_db", lambda: None)
        assert cli.main(["recovery-codes"]) == 0
        printed = [line.strip() for line in capsys.readouterr().out.splitlines()]
        assert sum(1 for line in printed if len(line) == 19 and line.count("-") == 3) == 10


class TestServiceTokens:
    @pytest.fixture
    def tokens(self, db_factory, account):
        with db_factory() as db:
            return {
                "read": service.add_service_token(db, "export", "read"),
                "write": service.add_service_token(db, "hermes-gate", "write"),
            }

    def test_read_token_can_read(self, client, tokens, auth_on):
        response = client.get("/api/portfolio", headers={"Authorization": f"Bearer {tokens['read']}"})
        assert response.status_code == 200

    def test_read_token_cannot_write(self, client, tokens, auth_on):
        response = client.post("/api/journal", json={}, headers={"Authorization": f"Bearer {tokens['read']}"})
        assert response.status_code == 403
        assert response.json()["detail"] == "auth.readOnlyToken"

    def test_write_token_needs_no_csrf_header(self, client, tokens, auth_on):
        response = client.post("/api/journal", json={}, headers={"Authorization": f"Bearer {tokens['write']}"})
        assert response.status_code not in (401, 403)

    def test_unknown_token(self, client, tokens, auth_on):
        response = client.get("/api/portfolio", headers={"Authorization": "Bearer sat_inconnu"})
        assert response.status_code == 401

    def test_revoked_token(self, client, tokens, auth_on, db_factory):
        with db_factory() as db:
            assert service.revoke_service_token(db, "export")
        response = client.get("/api/portfolio", headers={"Authorization": f"Bearer {tokens['read']}"})
        assert response.status_code == 401

    def test_me_names_the_token(self, client, tokens, auth_on):
        me = client.get("/api/auth/me", headers={"Authorization": f"Bearer {tokens['write']}"}).json()
        assert me["via"] == "token:hermes-gate"

    def test_bad_scope(self, db_factory):
        with db_factory() as db, pytest.raises(ValueError):
            service.add_service_token(db, "x", "admin")


class TestJournalOnlyMode:
    """AUTH_REQUIRED=false (the default for now): nothing is refused, all is logged."""

    def test_unauthenticated_call_passes_and_is_logged(self, client, account, caplog):
        with caplog.at_level("WARNING", logger="stock_analyst.auth"):
            assert client.get("/api/portfolio").status_code == 200
        assert "refuserait GET /api/portfolio" in caplog.text

    def test_me_still_says_not_logged_in(self, client, account):
        assert client.get("/api/auth/me").status_code == 401

    def test_status_says_not_required(self, client):
        assert client.get("/api/auth/status").json() == {"required": False, "configured": False}


class TestStillLoopbackOnly:
    def test_a_valid_token_from_outside_is_still_refused(self, db_factory, account, auth_on):
        with db_factory() as db:
            token = service.add_service_token(db, "x", "write")

        def override_get_db():
            session = db_factory()
            try:
                yield session
            finally:
                session.close()

        async def call():
            transport = httpx.ASGITransport(app=app, client=("203.0.113.5", 1234))
            async with httpx.AsyncClient(transport=transport, base_url="https://testserver") as c:
                return await c.get("/api/portfolio", headers={"Authorization": f"Bearer {token}"})

        app.dependency_overrides[get_db] = override_get_db
        try:
            assert asyncio.run(call()).status_code == 403
        finally:
            app.dependency_overrides.clear()


class TestCliQr:
    def test_no_qrencode_no_qr(self, monkeypatch):
        from app.auth import __main__ as cli

        monkeypatch.setenv("PATH", "")
        assert cli._print_qr("otpauth://totp/x?secret=ABC") is False

    def test_link_goes_through_stdin(self, monkeypatch, tmp_path):
        from app.auth import __main__ as cli

        seen = tmp_path / "seen"
        fake = tmp_path / "qrencode"
        fake.write_text(f'#!/bin/sh\necho "$@" > {seen}.args\ncat > {seen}\n')
        fake.chmod(0o755)
        monkeypatch.setenv("PATH", f"{tmp_path}:/usr/bin:/bin")
        assert cli._print_qr("otpauth://totp/x?secret=ABC") is True
        assert seen.read_text() == "otpauth://totp/x?secret=ABC"
        assert "secret" not in (tmp_path / "seen.args").read_text()


class TestDockerBridge:
    """The sandbox reaches two routes over the docker bridge; with the login
    required it needs a token there too, and the token opens nothing else."""

    @pytest.fixture
    def bridge_call(self, db_factory):
        def override_get_db():
            session = db_factory()
            try:
                yield session
            finally:
                session.close()

        def call(method, path, token=None):
            async def go():
                transport = httpx.ASGITransport(app=app, client=("172.17.0.5", 40000))
                headers = {"Authorization": f"Bearer {token}"} if token else {}
                async with httpx.AsyncClient(transport=transport, base_url="http://testserver") as c:
                    return await c.request(method, path, headers=headers)

            app.dependency_overrides[get_db] = override_get_db
            try:
                return asyncio.run(go())
            finally:
                app.dependency_overrides.clear()

        return call

    @pytest.fixture
    def sandbox_token(self, db_factory, account):
        with db_factory() as db:
            return service.add_service_token(db, "sandbox", "write")

    def test_without_token_refused(self, bridge_call, account, auth_on):
        assert bridge_call("GET", "/api/settings/api-keys").status_code == 401
        assert bridge_call("POST", "/api/prices/refresh").status_code == 401

    def test_with_token_passes(self, bridge_call, sandbox_token, auth_on):
        assert bridge_call("GET", "/api/settings/api-keys", sandbox_token).status_code == 200

    def test_token_opens_no_other_route(self, bridge_call, sandbox_token, auth_on):
        assert bridge_call("GET", "/api/portfolio", sandbox_token).status_code == 403
