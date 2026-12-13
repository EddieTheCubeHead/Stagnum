export interface PoolMember {
    id: number
    name: string
    spotify_icon_uri: string
    spotify_resource_uri: string
    metadata: {
        link: string
        album_name: string | null
        album_link: string | null
        artists: [
            {
                name: string
                link: string
            },
        ]
    }
}
