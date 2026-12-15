import { createFileRoute } from "@tanstack/react-router"
import { z } from "zod"
import { zodValidator } from "@tanstack/zod-adapter"
import { SearchSkeleton } from "../search/components/SearchSkeleton.tsx"
import { SearchTopBar } from "../search/components/searchTopBar/SearchTopBar.tsx"
import { SearchResults } from "../search/components/SearchResults.tsx"
import { useSearchStates } from "../search/hooks/useSearchStates.ts"
import { useToken } from "../api/tokenHolder.ts"
import { useQuery } from "@tanstack/react-query"
import { spotifyGeneralSearchOptions } from "../api/queryOptions.ts"

const openedSearchTabsSchema = z.object({
    tracks: z.boolean(),
    albums: z.boolean(),
    artists: z.boolean(),
    playlists: z.boolean(),
})

const searchOpenedSchema = z.object({
    query: z.string(),
    openedTabs: z.optional(openedSearchTabsSchema),
})

export const Route = createFileRoute("/search")({
    component: SearchQueryComponent,
    validateSearch: zodValidator(searchOpenedSchema),
})

function SearchQueryComponent() {
    const { query } = Route.useSearch()
    const token = useToken()
    const { data, isLoading } = useQuery(spotifyGeneralSearchOptions(query, token))
    const {
        toggleCategory,
        toggleFocus,
        tracks,
        artists,
        albums,
        playlists,
        isTracksFocused,
        isArtistsFocused,
        isAlbumsFocused,
        isPlaylistsFocused,
    } = useSearchStates()
    return (
        <section
            className="min-w-0 grow max-w-full basis-2/3 space-y-2 h-[calc(100vh-3rem)] overflow-y-auto"
            aria-label="Search results"
        >
            {isLoading || !data ? (
                <SearchSkeleton />
            ) : (
                <>
                    <SearchTopBar
                        toggleFocus={toggleFocus}
                        isTracksFocused={isTracksFocused}
                        isAlbumsFocused={isAlbumsFocused}
                        isArtistsFocused={isArtistsFocused}
                        isPlaylistsFocused={isPlaylistsFocused}
                    />
                    <SearchResults
                        results={data}
                        toggleCategory={toggleCategory}
                        tracks={tracks}
                        artists={artists}
                        albums={albums}
                        playlists={playlists}
                    />
                </>
            )}
        </section>
    )
}
