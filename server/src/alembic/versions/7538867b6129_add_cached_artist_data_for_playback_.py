"""Add cached artist data for playback session

Revision ID: 7538867b6129
Revises: 33c6666f497c
Create Date: 2026-12-13 19:27:56.460611

"""

from typing import Sequence, Union

import sqlalchemy as sa

from alembic import op

# revision identifiers, used by Alembic.
revision: str = "7538867b6129"
down_revision: Union[str, None] = "33c6666f497c"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "PlaybackSessionArtist",
        sa.Column("user_id", sa.String(length=64), nullable=False),
        sa.Column("name", sa.String(length=128), nullable=False),
        sa.Column("link", sa.String(length=256), nullable=False),
        sa.Column("insert_time_stamp", sa.DateTime(), nullable=False),
        sa.ForeignKeyConstraint(
            ["user_id"],
            ["PlaybackSession.user_id"],
            name="PlaybackSessionArtist_user_id_fkey",
            onupdate="CASCADE",
            ondelete="CASCADE",
        ),
        sa.PrimaryKeyConstraint("user_id", "name"),
    )


def downgrade() -> None:
    op.drop_table("PlaybackSessionArtist")
