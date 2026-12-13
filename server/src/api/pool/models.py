from pydantic import BaseModel

from api.common.models import PoolJoinedUser, UserModel


class PoolContent(BaseModel):
    spotify_uri: str


class PoolCreationData(BaseModel):
    spotify_uris: list[PoolContent]


class PoolMemberSpotifyMetadataArtistModel(BaseModel):
    name: str
    link: str


class PoolMemberSpotifyMetadataModel(BaseModel):
    link: str
    album_name: str | None = None
    album_link: str | None = None
    artists: list[PoolMemberSpotifyMetadataArtistModel] = []


class PoolMember(BaseModel):
    name: str
    spotify_icon_uri: str
    spotify_resource_uri: str
    metadata: PoolMemberSpotifyMetadataModel | None = None


class SavedPoolMember(PoolMember):
    id: int


class PoolTrack(SavedPoolMember):
    duration_ms: int


class PoolCollection(SavedPoolMember):
    tracks: list[PoolTrack]


class UnsavedPoolTrack(PoolMember):
    duration_ms: int
    id: int | None = None


class UnsavedPoolCollection(PoolMember):
    tracks: list[UnsavedPoolTrack]


class PoolUserContents(BaseModel):
    tracks: list[PoolTrack]
    collections: list[PoolCollection]
    user: PoolJoinedUser


class UnsavedPoolUserContents(BaseModel):
    tracks: list[UnsavedPoolTrack]
    collections: list[UnsavedPoolCollection]
    user: UserModel


class PoolFullContents(BaseModel):
    users: list[PoolUserContents]
    is_active: bool
    currently_playing: UnsavedPoolTrack | None
    share_code: str | None = None
    owner: UserModel | None = None
