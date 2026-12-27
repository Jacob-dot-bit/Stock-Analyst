"""Login, logout and password changes for the browser."""

from __future__ import annotations

import time

from fastapi import APIRouter, Depends, HTTPException, Request, Response
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from app.auth import service
from app.auth.dependency import SESSION_COOKIE
from app.config import get_settings
from app.db import get_db

router = APIRouter(prefix="/api/auth", tags=["auth"])


class LoginRequest(BaseModel):
    username: str = Field(max_length=64)
    password: str = Field(max_length=256)
    code: str | None = Field(default=None, max_length=16)


class ResetRequest(BaseModel):
    username: str = Field(max_length=64)
    recovery_code: str = Field(max_length=64)
    new_password: str = Field(max_length=256)
    code: str | None = Field(default=None, max_length=16)


class ChangePasswordRequest(BaseModel):
    current_password: str = Field(max_length=256)
    new_password: str = Field(max_length=256)


class CurrentPassword(BaseModel):
    current_password: str = Field(max_length=256)


class RecoveryCodes(BaseModel):
    codes: list[str]


class Status(BaseModel):
    required: bool
    configured: bool


class Me(BaseModel):
    username: str | None
    via: str
    totp_enabled: bool
    recovery_codes_left: int


#: Refusals that cost an attempt, and so also wait a little.
_GUESSES = frozenset({service.INVALID_CREDENTIALS, service.INVALID_RECOVERY, service.WRONG_PASSWORD})


def _http_error(err: service.LoginError) -> HTTPException:
    if err.code == service.LOCKED:
        return HTTPException(
            status_code=429,
            detail=err.code,
            headers={"Retry-After": str(err.retry_after or 60)},
        )
    delay = get_settings().auth_failure_delay_s
    if err.code in _GUESSES and delay > 0:
        # Slows down guessing; the routes are sync, so this blocks one worker
        # thread, not the server.
        time.sleep(delay)
    if err.code == service.NOT_CONFIGURED:
        status = 503
    elif err.code in (service.PASSWORD_TOO_SHORT, service.WRONG_PASSWORD):
        status = 400
    else:
        status = 401
    return HTTPException(status_code=status, detail=err.code)


def _session_response(token: str) -> Response:
    settings = get_settings()
    response = Response(status_code=204)
    response.set_cookie(
        SESSION_COOKIE,
        token,
        max_age=settings.auth_session_max_days * 86400,
        httponly=True,
        secure=settings.auth_cookie_secure,
        samesite="strict",
        path="/",
    )
    return response


SESSION_ONLY = "auth.sessionOnly"


def _require_browser_session(request: Request) -> None:
    """Password changes are for the person at the browser, not for scripts."""
    if getattr(request.state, "auth", None) != "session":
        raise HTTPException(status_code=403, detail=SESSION_ONLY)


@router.post("/login", status_code=204)
def login(body: LoginRequest, db: Session = Depends(get_db)) -> Response:
    try:
        token = service.login(db, body.username, body.password, body.code)
    except service.LoginError as err:
        raise _http_error(err) from err
    return _session_response(token)


@router.post("/reset-password", status_code=204)
def reset_password(body: ResetRequest, db: Session = Depends(get_db)) -> Response:
    """Forgotten password: a recovery code (and the 6-digit code) sets a new one."""
    try:
        token = service.reset_password(db, body.username, body.recovery_code, body.new_password, body.code)
    except service.LoginError as err:
        raise _http_error(err) from err
    return _session_response(token)


@router.post("/change-password", status_code=204)
def change_password(body: ChangePasswordRequest, request: Request, db: Session = Depends(get_db)) -> Response:
    _require_browser_session(request)
    try:
        token = service.change_password(db, body.current_password, body.new_password)
    except service.LoginError as err:
        raise _http_error(err) from err
    return _session_response(token)


@router.post("/recovery-codes", response_model=RecoveryCodes)
def recovery_codes(
    body: CurrentPassword, request: Request, response: Response, db: Session = Depends(get_db)
) -> RecoveryCodes:
    """A new batch of recovery codes, shown this once. The old ones stop working."""
    _require_browser_session(request)
    try:
        codes = service.regenerate_recovery_codes(db, body.current_password)
    except service.LoginError as err:
        raise _http_error(err) from err
    response.headers["Cache-Control"] = "no-store"
    return RecoveryCodes(codes=codes)


@router.post("/logout", status_code=204)
def logout(request: Request, db: Session = Depends(get_db)) -> Response:
    service.logout(db, request.cookies.get(SESSION_COOKIE))
    response = Response(status_code=204)
    response.delete_cookie(SESSION_COOKIE, path="/")
    return response


@router.get("/me", response_model=Me)
def me(request: Request, db: Session = Depends(get_db)) -> Me:
    account = service.get_account(db)
    auth = getattr(request.state, "auth", None)
    if auth is None:
        # Only reachable while AUTH_REQUIRED=false: say so instead of
        # pretending to be logged in.
        raise HTTPException(status_code=401, detail="auth.required")
    via = "session" if auth == "session" else f"token:{auth.name}"
    return Me(
        username=account.username if account else None,
        via=via,
        totp_enabled=bool(account and account.totp_enabled),
        recovery_codes_left=service.recovery_codes_left(db),
    )


@router.get("/status", response_model=Status)
def status(db: Session = Depends(get_db)) -> Status:
    """Whether the login page should be shown, readable before logging in.

    Says nothing about the account beyond whether one exists.
    """
    return Status(required=get_settings().auth_required, configured=service.get_account(db) is not None)
