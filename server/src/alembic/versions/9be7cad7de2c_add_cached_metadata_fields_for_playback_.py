"""Add cached metadata fields for playback session

Revision ID: 9be7cad7de2c
Revises: 33c6666f497c
Create Date: 2026-12-12 22:00:23.136333

"""

from typing import Sequence, Union

import sqlalchemy as sa

from alembic import op

# revision identifiers, used by Alembic.
revision: str = "9be7cad7de2c"
down_revision: Union[str, None] = "33c6666f497c"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column("PlaybackSession", sa.Column("current_track_link", sa.String(length=256), nullable=True))
    op.add_column("PlaybackSession", sa.Column("current_track_album_link", sa.String(length=256), nullable=True))
    op.add_column("PlaybackSession", sa.Column("current_track_album_name", sa.String(length=128), nullable=True))


def downgrade() -> None:
    op.drop_column("PlaybackSession", "current_track_album_name")
    op.drop_column("PlaybackSession", "current_track_album_link")
    op.drop_column("PlaybackSession", "current_track_link")
