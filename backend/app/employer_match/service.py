"""Employer match ("abondement") on the Amundi employee savings plans,
rebuilt from the imported operations journal (`AMUNDI_OP` rows, Step 3u.88).

The journal gives a payment and its match as two rows of the same day and
fund: the holder's own money (origin ``VV`` for a voluntary payment, ``RSP``
profit-sharing, ``INT`` incentive bonus) and the company's (origin ``ABD``).
The match is booked *net*: CSG and CRDS are taken from it before it is
invested. The gross match, the one a plan's rules and the portal's
simulator speak of, is the net one divided by ``1 - SOCIAL_CHARGES``.

What this answers: how much was paid and matched month by month, the
effective rate of each payment, whether that rate ever moved (as opposed to
the payment moving), and, when the plan's yearly ceiling is configured, how
much can still be paid this year before the match stops. See DEVLOG
"Step 3u.118".
"""

from __future__ import annotations

from collections import defaultdict
from dataclasses import dataclass
from datetime import date

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.config import get_settings
from app.ingest.amundi_import import AMUNDI_ACCOUNTS
from app.ingest.amundi_operations_import import EMPLOYER_MATCH_ORIGIN
from app.models import Transaction, TxType

#: CSG (9.2 %) + CRDS (0.5 %) withheld from the employer match.
SOCIAL_CHARGES = 0.097
#: Origin of a voluntary payment: the only payments a yearly ceiling counts.
VOLUNTARY_ORIGIN = "VV"
#: Two payments whose gross rates differ by more than this (in points) are
#: a change of rate, not cent rounding of the net match.
RATE_CHANGE_POINTS = 0.5


@dataclass
class _Payment:
    day: date
    account: str
    fund: str
    kind: str
    paid: float = 0.0
    match_net: float = 0.0

    @property
    def match_gross(self) -> float:
        return round(self.match_net / (1 - SOCIAL_CHARGES), 2)

    @property
    def rate(self) -> float | None:
        """Gross match per euro paid, in percent."""
        return round(self.match_gross / self.paid * 100, 2) if self.paid > 0 else None


def _payments(db: Session) -> list[_Payment]:
    """One entry per (day, plan, fund, kind of payment): own money and the
    match that came with it. A match row with no own row beside it is kept
    under the kind ``ABD`` (nothing paid, all match)."""
    rows = db.execute(
        select(Transaction.executed_at, Transaction.account, Transaction.amount, Transaction.raw).where(
            Transaction.type == TxType.AMUNDI_OPERATION
        )
    ).all()
    groups: dict[tuple, list[tuple[str | None, float]]] = defaultdict(list)
    for executed_at, account, amount, raw in rows:
        raw = raw or {}
        if raw.get("op_type") != "SOUS":
            continue
        key = (executed_at.date(), account or "", raw.get("fund") or "", raw.get("op_subtype"))
        groups[key].append((raw.get("origin"), amount or 0.0))

    payments: list[_Payment] = []
    for (day, account, fund, _subtype), lines in groups.items():
        own = [(origin, amount) for origin, amount in lines if origin != EMPLOYER_MATCH_ORIGIN]
        kinds = sorted({origin or "?" for origin, _ in own})
        payment = _Payment(day, account, fund, "+".join(kinds) if kinds else EMPLOYER_MATCH_ORIGIN)
        payment.paid = round(sum(amount for _, amount in own), 2)
        payment.match_net = round(
            sum(amount for origin, amount in lines if origin == EMPLOYER_MATCH_ORIGIN), 2
        )
        payments.append(payment)
    payments.sort(key=lambda p: (p.day, p.account, p.fund, p.kind))
    return payments


def _ceilings() -> dict[str, float]:
    settings = get_settings()
    configured = {
        AMUNDI_ACCOUNTS["PEG"]: settings.employer_match_ceiling_peg,
        AMUNDI_ACCOUNTS["PERCO"]: settings.employer_match_ceiling_perco,
    }
    return {account: value for account, value in configured.items() if value}


def _totals(payments: list[_Payment]) -> dict:
    paid = round(sum(p.paid for p in payments), 2)
    matched_paid = round(sum(p.paid for p in payments if p.match_net > 0), 2)
    match_net = round(sum(p.match_net for p in payments), 2)
    match_gross = round(sum(p.match_gross for p in payments), 2)
    return {
        "paid": paid,
        "match_net": match_net,
        "match_gross": match_gross,
        # Over the payments that were matched: a profit-sharing line the plan
        # never matches would otherwise drag the rate down.
        "rate": round(match_gross / matched_paid * 100, 2) if matched_paid else None,
        "unmatched_paid": round(paid - matched_paid, 2),
    }


def _rate_changes(payments: list[_Payment]) -> list[dict]:
    """Each time the gross rate of a plan's matched payments of one kind
    differs from the previous one, in date order. A payment with no match at
    all is reported as a change to 0 (a ceiling reached, or a kind the plan
    stopped matching)."""
    changes: list[dict] = []
    last: dict[tuple[str, str], float] = {}
    for p in payments:
        if p.paid <= 0:
            continue
        key = (p.account, p.kind)
        rate = p.rate or 0.0
        if key not in last:
            if rate == 0.0:
                continue  # a kind never matched is not a change
            last[key] = rate
            continue
        if abs(rate - last[key]) > RATE_CHANGE_POINTS:
            changes.append(
                {"date": p.day, "account": p.account, "kind": p.kind, "fund": p.fund,
                 "paid": p.paid, "rate_before": last[key], "rate_after": rate}
            )
            last[key] = rate
    return changes


def _ceiling_status(account: str, year_payments: list[_Payment], ceiling: float | None) -> dict | None:
    if ceiling is None:
        return None
    voluntary = [p for p in year_payments if p.kind == VOLUNTARY_ORIGIN]
    paid = round(sum(p.paid for p in voluntary), 2)
    remaining = round(max(0.0, ceiling - paid), 2)
    rated = [p.rate for p in voluntary if p.rate]
    rate = rated[-1] if rated else None
    left_gross = round(remaining * rate / 100, 2) if rate is not None else None
    return {
        "account": account,
        "ceiling": ceiling,
        "voluntary_paid": paid,
        "remaining": remaining,
        # At the rate of the year's last matched voluntary payment.
        "rate": rate,
        "match_left_gross": left_gross,
        "match_left_net": round(left_gross * (1 - SOCIAL_CHARGES), 2) if left_gross is not None else None,
    }


def employer_match(db: Session, year: int | None = None) -> dict:
    payments = _payments(db)
    as_of = max((p.day for p in payments), default=None)
    if year is None:
        year = date.today().year

    accounts = sorted({p.account for p in payments})
    ceilings = _ceilings()
    plans = []
    for account in accounts or sorted(ceilings):
        mine = [p for p in payments if p.account == account]
        this_year = [p for p in mine if p.day.year == year]
        months: dict[str, list[_Payment]] = defaultdict(list)
        for p in this_year:
            months[p.day.strftime("%Y-%m")].append(p)
        by_year: dict[int, list[_Payment]] = defaultdict(list)
        for p in mine:
            by_year[p.day.year].append(p)
        plans.append(
            {
                "account": account,
                "year": _totals(this_year),
                "months": [{"month": month, **_totals(items)} for month, items in sorted(months.items())],
                "years": [{"year": y, **_totals(items)} for y, items in sorted(by_year.items())],
                "ceiling": _ceiling_status(account, this_year, ceilings.get(account)),
            }
        )

    return {
        "as_of": as_of,
        "year": year,
        "social_charges": SOCIAL_CHARGES,
        "plans": plans,
        "payments": [
            {
                "date": p.day,
                "account": p.account,
                "fund": p.fund,
                "kind": p.kind,
                "paid": p.paid,
                "match_net": p.match_net,
                "match_gross": p.match_gross,
                "rate": p.rate,
            }
            for p in payments
            if p.day.year == year
        ],
        "rate_changes": _rate_changes(payments),
    }
