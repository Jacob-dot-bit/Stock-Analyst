"""Employer match on the Amundi plans, from the imported operations journal.
Read-only. See `app/employer_match/service.py` and DEVLOG "Step 3u.118".
"""

from __future__ import annotations

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.db import get_db
from app.employer_match.service import employer_match
from app.schemas import EmployerMatchOut

router = APIRouter(prefix="/api/employer-match", tags=["employer-match"])


@router.get("", response_model=EmployerMatchOut)
def get_employer_match(
    year: int | None = Query(None, ge=2000, le=2100, description="Calendar year; the current one by default"),
    db: Session = Depends(get_db),
) -> EmployerMatchOut:
    return EmployerMatchOut.model_validate(employer_match(db, year=year))
