"""add auth_recovery_codes: one-time codes to reset a forgotten password

See DEVLOG "Step 3u.124" and app/auth/service.py (reset_password).

Revision ID: 5b7e1d9a3c42
Revises: c4e8a1f7d2b9
Create Date: 2026-12-27 12:00:00.000000

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '5b7e1d9a3c42'
down_revision: Union[str, Sequence[str], None] = 'c4e8a1f7d2b9'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    op.create_table(
        'auth_recovery_codes',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('code_hash', sa.String(length=64), nullable=False),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('used_at', sa.DateTime(timezone=True), nullable=True),
        sa.PrimaryKeyConstraint('id'),
        sa.UniqueConstraint('code_hash'),
    )


def downgrade() -> None:
    """Downgrade schema."""
    op.drop_table('auth_recovery_codes')
