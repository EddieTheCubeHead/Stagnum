import pytest
from starlette.testclient import TestClient

from api.pool.models import PoolFullContents
from database.entities import PoolMember, User
from test_types.callables import AssertTokenInHeaders, CreatePool, ValidateErrorResponse, ValidateModel
from test_types.typed_dictionaries import Headers


def should_get_all_existing_tracks(
    existing_pool: list[PoolMember], test_client: TestClient, valid_token_header: Headers, validate_model: ValidateModel
) -> None:
    response = test_client.get("/pool", headers=valid_token_header)

    user_pool = validate_model(PoolFullContents, response).users[0]
    assert len(user_pool.tracks) == len(existing_pool)


def should_return_mix_of_tracks_and_collections_correctly(
    create_pool: CreatePool, test_client: TestClient, valid_token_header: Headers, validate_model: ValidateModel
) -> None:
    track_amount = 25
    create_pool(tracks=track_amount, artists=1, albums=[14], playlists=[123])

    response = test_client.get("/pool", headers=valid_token_header)

    user_pool = validate_model(PoolFullContents, response).users[0]
    assert len(user_pool.tracks) == track_amount
    assert len(user_pool.collections) == 3


@pytest.mark.usefixtures("existing_pool")
def should_include_token_in_headers(
    test_client: TestClient, valid_token_header: Headers, assert_token_in_headers: AssertTokenInHeaders
) -> None:
    response = test_client.get("/pool", headers=valid_token_header)
    assert_token_in_headers(response)


def should_return_not_found_if_no_pool_for_user(
    test_client: TestClient,
    valid_token_header: Headers,
    logged_in_user: User,
    validate_error_response: ValidateErrorResponse,
) -> None:
    response = test_client.get("/pool", headers=valid_token_header)

    validate_error_response(response, 404, f"Could not find pool for user {logged_in_user.spotify_username}")


@pytest.mark.usefixtures("existing_pool")
def should_return_self_as_owner(
    test_client: TestClient, logged_in_user: User, valid_token_header: Headers, validate_model: ValidateModel
) -> None:
    response = test_client.get("/pool", headers=valid_token_header)

    pool = validate_model(PoolFullContents, response)
    assert pool.owner.spotify_id == logged_in_user.spotify_id


@pytest.mark.usefixtures("existing_pool")
def should_return_self_link_album_link_and_artist_links_for_tracks(
    test_client: TestClient, valid_token_header: Headers, validate_model: ValidateModel
) -> None:
    response = test_client.get("/pool", headers=valid_token_header)

    pool = validate_model(PoolFullContents, response)
    for track in pool.users[0].tracks:
        metadata = track.metadata
        assert metadata is not None
        # We always mock the href with "api" string and the external url with "url.spotify"
        assert "api" not in metadata.link
        assert "url.spotify" in metadata.link
        assert metadata.album_link is not None
        assert "api" not in metadata.album_link
        assert "url.spotify" in metadata.album_link
        for artist in metadata.artists:
            assert "api" not in artist.link
            assert "url.spotify" in artist.link


def should_return_self_link_and_possible_artist_links_for_collections(
    create_pool: CreatePool, test_client: TestClient, valid_token_header: Headers, validate_model: ValidateModel
) -> None:
    create_pool(artists=10, albums=[10, 10, 12, 13], playlists=[10, 10, 8])
    response = test_client.get("/pool", headers=valid_token_header)

    pool = validate_model(PoolFullContents, response)
    for collection in pool.users[0].collections:
        metadata = collection.metadata
        assert metadata is not None
        # We always mock the href with "api" string and the external url with "url.spotify"
        assert "api" not in metadata.link
        assert "url.spotify" in metadata.link
        assert metadata.album_link is None
        for artist in metadata.artists:
            assert "api" not in artist.link
            assert "url.spotify" in artist.link


def should_return_self_link_and_possible_artist_links_for_tracks_in_collections(
    create_pool: CreatePool, test_client: TestClient, valid_token_header: Headers, validate_model: ValidateModel
) -> None:
    create_pool(artists=10, albums=[10, 10, 12, 13], playlists=[10, 10, 8])
    response = test_client.get("/pool", headers=valid_token_header)

    pool = validate_model(PoolFullContents, response)
    for collection in pool.users[0].collections:
        for track in collection.tracks:
            metadata = track.metadata
            assert metadata is not None
            # We always mock the href with "api" string and the external url with "url.spotify"
            assert "api" not in metadata.link
            assert "url.spotify" in metadata.link
            assert metadata.album_link is not None
            assert "api" not in metadata.album_link
            assert "url.spotify" in metadata.album_link
            for artist in metadata.artists:
                assert "api" not in artist.link
                assert "url.spotify" in artist.link


@pytest.mark.usefixtures("existing_pool")
def should_return_currently_playing_track_links(
    test_client: TestClient, valid_token_header: Headers, validate_model: ValidateModel
) -> None:
    response = test_client.get("/pool", headers=valid_token_header)

    pool = validate_model(PoolFullContents, response)
    metadata = pool.currently_playing.metadata
    assert metadata is not None
    # We always mock the href with "api" string and the external url with "url.spotify"
    assert "api" not in metadata.link
    assert "url.spotify" in metadata.link
    assert metadata.album_link is not None
    assert "api" not in metadata.album_link
    assert "url.spotify" in metadata.album_link
    assert len(metadata.artists) > 0
    for artist in metadata.artists:
        assert "api" not in artist.link
        assert "url.spotify" in artist.link
