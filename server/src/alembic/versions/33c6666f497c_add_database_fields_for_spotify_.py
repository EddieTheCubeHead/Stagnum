"""Add database fields for spotify resource metadata

Revision ID: 33c6666f497c
Revises: e5382c8b5f3e
Create Date: 2026-11-17 20:35:30.116913

"""

from collections.abc import Sequence
from typing import Union

import sqlalchemy as sa

from alembic import op

# revision identifiers, used by Alembic.
revision: str = "33c6666f497c"
down_revision: Union[str, None] = "e5382c8b5f3e"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "PoolMemberSpotifyMetadata",
        sa.Column("pool_member_id", sa.Integer(), nullable=False),
        sa.Column("link", sa.String(length=256), nullable=False),
        sa.Column("album_name", sa.String(length=128), nullable=True),
        sa.Column("album_link", sa.String(length=256), nullable=True),
        sa.Column("insert_time_stamp", sa.DateTime(), nullable=False),
        sa.ForeignKeyConstraint(
            ["pool_member_id"],
            ["PoolMember.id"],
            onupdate="CASCADE",
            ondelete="CASCADE",
            name="PoolMemberSpotifyMetadata_pool_member_id_fkey",
        ),
        sa.PrimaryKeyConstraint("pool_member_id"),
    )
    op.create_table(
        "PoolMemberSpotifyMetadataArtist",
        sa.Column("pool_member_metadata_id", sa.Integer(), nullable=False),
        sa.Column("name", sa.String(length=128), nullable=False),
        sa.Column("link", sa.String(length=256), nullable=False),
        sa.Column("insert_time_stamp", sa.DateTime(), nullable=False),
        sa.ForeignKeyConstraint(
            ["pool_member_metadata_id"],
            ["PoolMemberSpotifyMetadata.pool_member_id"],
            onupdate="CASCADE",
            ondelete="CASCADE",
            name="PoolMemberSpotifyMetadataArtist_pool_member_metadata_id_fkey",
        ),
        sa.PrimaryKeyConstraint("pool_member_metadata_id", "name"),
    )
    op.drop_constraint(op.f("fk_played_pool_member_pool_member"), "PlayedPoolMember", type_="foreignkey")
    op.drop_constraint(op.f("fk_played_pool_member_pool_joined_user"), "PlayedPoolMember", type_="foreignkey")
    op.create_foreign_key(
        "fk_played_pool_member_pool_member", "PlayedPoolMember", "PoolMember", ["pool_member_id"], ["id"]
    )
    op.create_foreign_key(
        "fk_played_pool_member_pool_joined_user", "PlayedPoolMember", "PoolJoinedUser", ["joined_user_id"], ["user_id"]
    )
    op.add_column("PlaybackSession", sa.Column("current_track_link", sa.String(length=256), nullable=True))
    op.add_column("PlaybackSession", sa.Column("current_track_album_link", sa.String(length=256), nullable=True))
    op.add_column("PlaybackSession", sa.Column("current_track_album_name", sa.String(length=128), nullable=True))


def downgrade() -> None:
    op.drop_constraint("fk_played_pool_member_pool_member", "PlayedPoolMember", type_="foreignkey")
    op.drop_constraint("fk_played_pool_member_pool_joined_user", "PlayedPoolMember", type_="foreignkey")
    op.create_foreign_key(
        op.f("fk_played_pool_member_pool_joined_user"),
        "PlayedPoolMember",
        "PoolJoinedUser",
        ["joined_user_id"],
        ["user_id"],
        onupdate="CASCADE",
        ondelete="SET NULL",
    )
    op.create_foreign_key(
        op.f("fk_played_pool_member_pool_member"),
        "PlayedPoolMember",
        "PoolMember",
        ["pool_member_id"],
        ["id"],
        onupdate="CASCADE",
        ondelete="SET NULL",
    )
    op.drop_table("PoolMemberSpotifyMetadataArtist")
    op.drop_table("PoolMemberSpotifyMetadata")
    op.drop_column("PlaybackSession", "current_track_album_name")
    op.drop_column("PlaybackSession", "current_track_album_link")
    op.drop_column("PlaybackSession", "current_track_link")
