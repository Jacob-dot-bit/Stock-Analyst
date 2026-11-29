"""Tests for the employer match view (`app/employer_match/`). Made-up
plans, funds and amounts in the shape of the Amundi operations journal
(see `test_amundi_operations_import.py`). See DEVLOG "Step 3u.118".
"""

from __future__ import annotations

from datetime import date
from unittest.mock import patch

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.config import get_settings
from app.db import Base, get_db
from app.employer_match.service import employer_match
from app.ingest.amundi_operations_import import parse_operations_rows
from app.ingest.service import import_amundi_operations_file
from app.main import app
from tests.test_amundi_operations_import import FUND_A, FUND_M, FUND_P, PEG, PERCO, _op, _rows

#: 40 % gross match, booked net of 9.7 % CSG/CRDS: 100 paid -> 36.12 net.
JOURNAL = _rows(
    _op(date(2025, 3, 1), "Versement volontaire", "VV", PEG, FUND_A, 50.0, 2.0, 100.0, "SOUS", "VVIND"),
    _op(date(2025, 3, 1), "Versement volontaire", "ABD", PEG, FUND_A, 50.0, 0.72, 36.12, "SOUS", "VVIND"),
    _op(date(2026, 1, 10), "Versement volontaire", "VV", PEG, FUND_A, 50.0, 4.0, 200.0, "SOUS", "VVIND"),
    _op(date(2026, 1, 10), "Versement volontaire", "ABD", PEG, FUND_A, 50.0, 1.44, 72.24, "SOUS", "VVIND"),
    # Two payments the same day are one.
    _op(date(2026, 3, 5), "Versement volontaire", "VV", PEG, FUND_A, 50.0, 1.0, 50.0, "SOUS", "VVIND"),
    _op(date(2026, 3, 5), "Versement volontaire", "VV", PEG, FUND_A, 50.0, 1.0, 50.0, "SOUS", "VVIND"),
    _op(date(2026, 3, 5), "Versement volontaire", "ABD", PEG, FUND_A, 50.0, 0.72, 36.12, "SOUS", "VVIND"),
    # Profit-sharing the PEG does not match.
    _op(date(2026, 5, 31), "participation", "RSP", PEG, FUND_M, 10.0, 8.0, 80.0, "SOUS", "RSP"),
    # The rate drops to 20 % gross: 100 paid -> 18.06 net.
    _op(date(2026, 6, 1), "Versement volontaire", "VV", PEG, FUND_A, 50.0, 2.0, 100.0, "SOUS", "VVIND"),
    _op(date(2026, 6, 1), "Versement volontaire", "ABD", PEG, FUND_A, 50.0, 0.36, 18.06, "SOUS", "VVIND"),
    # Neither a payment nor a match: left out.
    _op(date(2026, 6, 15), "Dividendes capitalisés", None, PEG, FUND_A, 50.0, 0.1, 5.0, "OST", "CAPIT"),
    _op(date(2026, 7, 1), "Arbitrage/Transfert", None, PEG, FUND_M, 10.0, -8.0, -80.0, "ARB", "LIBRE"),
    _op(date(2026, 7, 1), "Arbitrage/Transfert", None, PERCO, FUND_P, 20.0, 4.0, 80.0, "ARB", "LIBRE"),
    _op(date(2026, 9, 1), "participation", "RSP", PERCO, FUND_P, 20.0, 1.0, 20.0, "SOUS", "RSP"),
    _op(date(2026, 9, 1), "participation", "ABD", PERCO, FUND_P, 20.0, 1.8, 36.12, "SOUS", "RSP"),
)


@pytest.fixture
def db():
    engine = create_engine("sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool)
    Base.metadata.create_all(engine)
    session = sessionmaker(bind=engine, autoflush=False, expire_on_commit=False)()
    with patch("app.ingest.service.parse_amundi_operations_export", return_value=parse_operations_rows(JOURNAL)):
        import_amundi_operations_file(session, b"journal", "ExportOperations.xlsb")
    yield session
    session.close()


@pytest.fixture
def ceiling(monkeypatch):
    def configure(peg: float | None = None) -> None:
        if peg is not None:
            monkeypatch.setenv("EMPLOYER_MATCH_CEILING_PEG", str(peg))
        get_settings.cache_clear()

    yield configure
    monkeypatch.delenv("EMPLOYER_MATCH_CEILING_PEG", raising=False)
    get_settings.cache_clear()


def _plan(view: dict, account: str) -> dict:
    return next(p for p in view["plans"] if p["account"] == account)


class TestEmployerMatch:
    def test_month_by_month_gross_and_net(self, db, ceiling):
        ceiling()
        peg = _plan(employer_match(db, year=2026), "Amundi PEG")
        months = {m["month"]: m for m in peg["months"]}
        assert sorted(months) == ["2026-01", "2026-03", "2026-05", "2026-06"]
        assert months["2026-01"]["match_net"] == 72.24
        assert months["2026-01"]["match_gross"] == 80.0
        assert months["2026-01"]["rate"] == 40.0
        assert months["2026-05"] == {
            "month": "2026-05", "paid": 80.0, "match_net": 0.0, "match_gross": 0.0, "rate": None,
            "unmatched_paid": 80.0,
        }

    def test_same_day_payments_are_one_and_keep_the_rate(self, db, ceiling):
        ceiling()
        payments = [p for p in employer_match(db, year=2026)["payments"] if p["date"] == date(2026, 3, 5)]
        assert [(p["paid"], p["match_gross"], p["rate"]) for p in payments] == [(100.0, 40.0, 40.0)]

    def test_year_rate_leaves_unmatched_payments_out(self, db, ceiling):
        ceiling()
        year = _plan(employer_match(db, year=2026), "Amundi PEG")["year"]
        assert year["paid"] == 480.0
        assert year["unmatched_paid"] == 80.0
        assert year["match_gross"] == 140.0
        assert year["rate"] == 35.0  # 140 gross over the 400 that were matched

    def test_a_change_of_rate_is_reported_once(self, db, ceiling):
        ceiling()
        changes = employer_match(db, year=2026)["rate_changes"]
        assert [(c["date"], c["account"], c["kind"], c["rate_before"], c["rate_after"]) for c in changes] == [
            (date(2026, 6, 1), "Amundi PEG", "VV", 40.0, 20.0)
        ]

    def test_every_year_is_summed(self, db, ceiling):
        ceiling()
        years = {y["year"]: y for y in _plan(employer_match(db, year=2026), "Amundi PEG")["years"]}
        assert years[2025]["paid"] == 100.0 and years[2025]["match_gross"] == 40.0

    def test_perco_match_on_profit_sharing(self, db, ceiling):
        ceiling()
        perco = _plan(employer_match(db, year=2026), "Amundi PERCO")
        assert perco["year"]["match_gross"] == 40.0
        assert perco["year"]["rate"] == 200.0
        assert perco["ceiling"] is None

    def test_no_ceiling_configured(self, db, ceiling):
        ceiling()
        assert _plan(employer_match(db, year=2026), "Amundi PEG")["ceiling"] is None

    def test_remaining_before_the_ceiling(self, db, ceiling):
        ceiling(peg=1000)
        status = _plan(employer_match(db, year=2026), "Amundi PEG")["ceiling"]
        # Voluntary payments only: the profit-sharing does not count.
        assert status["voluntary_paid"] == 400.0
        assert status["remaining"] == 600.0
        # At the year's last rate, 20 %.
        assert status["rate"] == 20.0
        assert status["match_left_gross"] == 120.0
        assert status["match_left_net"] == 108.36

    def test_ceiling_passed_leaves_nothing(self, db, ceiling):
        ceiling(peg=300)
        status = _plan(employer_match(db, year=2026), "Amundi PEG")["ceiling"]
        assert status["remaining"] == 0.0 and status["match_left_gross"] == 0.0

    def test_another_year(self, db, ceiling):
        ceiling()
        view = employer_match(db, year=2025)
        assert view["as_of"] == date(2026, 9, 1)
        assert [p["date"] for p in view["payments"]] == [date(2025, 3, 1)]

    def test_empty_journal(self, ceiling):
        ceiling(peg=1000)
        engine = create_engine("sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool)
        Base.metadata.create_all(engine)
        session = sessionmaker(bind=engine)()
        view = employer_match(session, year=2026)
        assert view["as_of"] is None and view["payments"] == []
        assert _plan(view, "Amundi PEG")["ceiling"]["remaining"] == 1000.0


class TestEmployerMatchApi:
    @pytest.fixture
    def client(self, db):
        app.dependency_overrides[get_db] = lambda: db
        yield TestClient(app)
        app.dependency_overrides.clear()

    def test_get(self, client, ceiling):
        ceiling(peg=1000)
        body = client.get("/api/employer-match?year=2026").json()
        assert body["year"] == 2026
        assert body["social_charges"] == 0.097
        assert _plan(body, "Amundi PEG")["ceiling"]["remaining"] == 600.0

    def test_year_out_of_range(self, client):
        assert client.get("/api/employer-match?year=1999").status_code == 422
