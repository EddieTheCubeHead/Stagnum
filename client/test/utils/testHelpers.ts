import { screen, within } from "@testing-library/react"
import { expect } from "vitest"
import { PoolMember } from "../../src/common/models/PoolMember.ts"
import { SpotifyTrack } from "../../src/search/models/SpotifyTrack.ts"
import { SpotifyAlbum } from "../../src/search/models/SpotifyAlbum.ts"
import { SpotifyArtist } from "../../src/search/models/SpotifyArtist.ts"
import { SpotifyPlaylist } from "../../src/search/models/SpotifyPlaylist.ts"

interface ExpectValidResourceCardArgs {
    resourceName: string
    resourceLink: string
    resourceIconName?: string | null
    resourceIconUri: string
    resourceIconLink?: string | null
    subresources: {
        name: string
        link: string
    }[]
}

export async function expectValidResourceCardForPoolTrack(track: PoolMember) {
    await expectValidResourceCard({
        resourceName: track.name,
        resourceLink: track.metadata.link,
        resourceIconName: track.metadata.album_name,
        resourceIconLink: track.metadata.album_link,
        resourceIconUri: track.spotify_icon_uri,
        subresources: track.metadata.artists,
    })
}

export async function expectValidResourceCardForSearchTrack(track: SpotifyTrack) {
    await expectValidResourceCard({
        resourceName: track.name,
        resourceLink: track.link,
        resourceIconName: track.album.name,
        resourceIconLink: track.album.link,
        resourceIconUri: track.album.icon_link,
        subresources: track.artists,
    })
}

export async function expectValidResourceCardForSearchAlbum(album: SpotifyAlbum) {
    await expectValidResourceCard({
        resourceName: album.name,
        resourceLink: album.link,
        resourceIconUri: album.icon_link,
        subresources: album.artists,
    })
}

export async function expectValidResourceCardForSearchArtist(artist: SpotifyArtist) {
    await expectValidResourceCard({
        resourceName: artist.name,
        resourceLink: artist.link,
        resourceIconUri: artist.icon_link,
        subresources: [],
    })
}

export async function expectValidResourceCardForSearchPlaylist(playlist: SpotifyPlaylist) {
    await expectValidResourceCard({
        resourceName: playlist.name,
        resourceLink: playlist.link,
        resourceIconUri: playlist.icon_link,
        subresources: [],
    })
}

async function expectValidResourceCard({
    resourceName,
    resourceLink,
    resourceIconName,
    resourceIconUri,
    resourceIconLink,
    subresources,
}: ExpectValidResourceCardArgs) {
    const resourceCard = await screen.findByRole("listitem", { name: resourceName })
    expect(resourceCard).toBeVisible()
    const { selfLink, iconLink } = getSelfAndIconLinks(resourceCard, resourceName, resourceIconName)
    expect(selfLink).toHaveAttribute("href", resourceLink)
    expect(iconLink).toHaveAttribute("href", resourceIconLink ?? resourceLink)
    const icon = within(iconLink).getByAltText(resourceIconName ?? resourceName)
    expect(icon).toBeVisible()
    expect(icon).toHaveAttribute("src", resourceIconUri)

    for (const { name, link } of subresources) {
        const subresourceLink = within(resourceCard).getByRole("link", { name })
        expect(subresourceLink).toBeVisible()
        expect(subresourceLink).toHaveAttribute("href", link)
    }
}

function getSelfAndIconLinks(resourceCard: HTMLElement, resourceName: string, resounceIconName?: string | null) {
    if (resounceIconName) {
        return {
            selfLink: within(resourceCard).getByRole("link", { name: resourceName }),
            iconLink: within(resourceCard).getByRole("link", { name: resounceIconName }),
        }
    }

    const links = within(resourceCard).getAllByRole("link", { name: resourceName })
    expect(links.length).toEqual(2)
    return {
        selfLink: links[1],
        iconLink: links[0],
    }
}
