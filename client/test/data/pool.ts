import { Pool } from "../../src/common/models/Pool.ts"
import { mockMeData } from "./me.ts"
import { anotherUser } from "./anotherUser.ts"

export const mockedCollectionPoolData: Pool = {
    users: [
        {
            tracks: [],
            collections: [
                {
                    id: 0,
                    name: "Doris",
                    spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
                    spotify_resource_uri: "spotify:album:0ey6IpLrWoRlsjiXVmDjw3",
                    metadata: {
                        link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
                        album_name: null,
                        album_link: null,
                        artists: [
                            {
                                name: "J. Karjalainen & Mustat Lasit",
                                link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                            },
                        ],
                    },
                    tracks: [
                        {
                            id: 1,
                            name: "Doris - 2003 Digital Remaster",
                            spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
                            spotify_resource_uri: "spotify:track:2nhdnaKozd5RGZc0TJCtmM",
                            metadata: {
                                link: "https://open.spotify.com/track/2nhdnaKozd5RGZc0TJCtmM",
                                album_name: "Doris",
                                album_link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
                                artists: [
                                    {
                                        name: "J. Karjalainen & Mustat Lasit",
                                        link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                                    },
                                ],
                            },
                            duration_ms: 211080,
                        },
                        {
                            id: 2,
                            name: "Mikä Mahtaa Olla In? - 2003 Digital Remaster",
                            spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
                            spotify_resource_uri: "spotify:track:3IPwjDnXbVZZt8LCjxLee5",
                            metadata: {
                                link: "https://open.spotify.com/track/3IPwjDnXbVZZt8LCjxLee5",
                                album_name: "Doris",
                                album_link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
                                artists: [
                                    {
                                        name: "J. Karjalainen & Mustat Lasit",
                                        link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                                    },
                                ],
                            },
                            duration_ms: 173960,
                        },
                        {
                            id: 3,
                            name: "Älä Soita Minulle - 2003 Digital Remaster",
                            spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
                            spotify_resource_uri: "spotify:track:3v0UuWczdVinoz5JnVQ2Tv",
                            metadata: {
                                link: "https://open.spotify.com/track/3v0UuWczdVinoz5JnVQ2Tv",
                                album_name: "Doris",
                                album_link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
                                artists: [
                                    {
                                        name: "J. Karjalainen & Mustat Lasit",
                                        link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                                    },
                                ],
                            },
                            duration_ms: 240626,
                        },
                        {
                            id: 4,
                            name: "Myrskytuuli - 2003 Digital Remaster",
                            spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
                            spotify_resource_uri: "spotify:track:3HEkfWSwu003SuYGwcOtpj",
                            metadata: {
                                link: "https://open.spotify.com/track/3HEkfWSwu003SuYGwcOtpj",
                                album_name: "Doris",
                                album_link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
                                artists: [
                                    {
                                        name: "J. Karjalainen & Mustat Lasit",
                                        link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                                    },
                                ],
                            },
                            duration_ms: 170120,
                        },
                        {
                            id: 5,
                            name: "Kotimaa - 2003 Digital Remaster",
                            spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
                            spotify_resource_uri: "spotify:track:63bYtXfi3luZEhMl0TYaDF",
                            metadata: {
                                link: "https://open.spotify.com/track/63bYtXfi3luZEhMl0TYaDF",
                                album_name: "Doris",
                                album_link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
                                artists: [
                                    {
                                        name: "J. Karjalainen & Mustat Lasit",
                                        link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                                    },
                                ],
                            },
                            duration_ms: 291360,
                        },
                        {
                            id: 6,
                            name: "Tähdenlento - 2003 Digital Remaster",
                            spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
                            spotify_resource_uri: "spotify:track:1trERhk965ofGs1LXn63eB",
                            metadata: {
                                link: "https://open.spotify.com/track/1trERhk965ofGs1LXn63eB",
                                album_name: "Doris",
                                album_link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
                                artists: [
                                    {
                                        name: "J. Karjalainen & Mustat Lasit",
                                        link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                                    },
                                ],
                            },
                            duration_ms: 161703,
                        },
                        {
                            id: 7,
                            name: "Blues On Mun Kaveri - 2003 Digital Remaster",
                            spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
                            spotify_resource_uri: "spotify:track:0R15DGT9EcbsFZTG0ZR7w9",
                            metadata: {
                                link: "https://open.spotify.com/track/0R15DGT9EcbsFZTG0ZR7w9",
                                album_name: "Doris",
                                album_link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
                                artists: [
                                    {
                                        name: "J. Karjalainen & Mustat Lasit",
                                        link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                                    },
                                ],
                            },
                            duration_ms: 205653,
                        },
                        {
                            id: 8,
                            name: "Iltapäivän Ratoksi - 2003 Digital Remaster",
                            spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
                            spotify_resource_uri: "spotify:track:47xqHzRRaG8xuAod4MpwIc",
                            metadata: {
                                link: "https://open.spotify.com/track/47xqHzRRaG8xuAod4MpwIc",
                                album_name: "Doris",
                                album_link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
                                artists: [
                                    {
                                        name: "J. Karjalainen & Mustat Lasit",
                                        link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                                    },
                                ],
                            },
                            duration_ms: 180080,
                        },
                        {
                            id: 9,
                            name: "Soulbeibi - 2003 Digital Remaster",
                            spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
                            spotify_resource_uri: "spotify:track:0McOaAsK3oPy0X4XZtESls",
                            metadata: {
                                link: "https://open.spotify.com/track/0McOaAsK3oPy0X4XZtESls",
                                album_name: "Doris",
                                album_link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
                                artists: [
                                    {
                                        name: "J. Karjalainen & Mustat Lasit",
                                        link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                                    },
                                ],
                            },
                            duration_ms: 238560,
                        },
                        {
                            id: 10,
                            name: "Oi Mikä Ihana Ilta - 2003 Digital Remaster",
                            spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
                            spotify_resource_uri: "spotify:track:5vYcHNT0mH00qQcgPM8TSc",
                            metadata: {
                                link: "https://open.spotify.com/track/5vYcHNT0mH00qQcgPM8TSc",
                                album_name: "Doris",
                                album_link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
                                artists: [
                                    {
                                        name: "J. Karjalainen & Mustat Lasit",
                                        link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                                    },
                                ],
                            },
                            duration_ms: 241360,
                        },
                    ],
                },
            ],
            user: mockMeData,
        },
    ],
    currently_playing: {
        name: "Soulbeibi - 2003 Digital Remaster",
        spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
        spotify_resource_uri: "spotify:track:0McOaAsK3oPy0X4XZtESls",
        metadata: {
            link: "https://open.spotify.com/track/0McOaAsK3oPy0X4XZtESls",
            album_name: "Doris",
            album_link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
            artists: [
                {
                    name: "J. Karjalainen & Mustat Lasit",
                    link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                },
            ],
        },
        duration_ms: 238560,
    },
    owner: mockMeData,
    is_active: true,
}

export const pausedPool: Pool = { ...mockedCollectionPoolData, is_active: false }
export const foreignPool: Pool = { ...mockedCollectionPoolData, owner: anotherUser, share_code: "322" }
export const sharedPool: Pool = { ...mockedCollectionPoolData, share_code: "31415" }
export const contentDeletedPool: Pool = {
    ...mockedCollectionPoolData,
    users: [
        {
            ...mockedCollectionPoolData.users[0],
            collections: [
                {
                    ...mockedCollectionPoolData.users[0].collections[0],
                    tracks: mockedCollectionPoolData.users[0].collections[0].tracks.filter(
                        (_track, index) => index !== 0,
                    ),
                },
            ],
        },
    ],
}
export const promotedPool: Pool = {
    ...mockedCollectionPoolData,
    users: [
        {
            ...mockedCollectionPoolData.users[0],
            user: {
                ...mockedCollectionPoolData.users[0].user,
                promoted_track_id: mockedCollectionPoolData.users[0].collections[0].tracks[0].id,
            },
        },
    ],
}

export const createMockedCollectionPoolData = (): Pool => {
    return {
        users: [
            {
                tracks: [],
                collections: [
                    {
                        id: 0,
                        name: "Doris",
                        spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
                        spotify_resource_uri: "spotify:album:0ey6IpLrWoRlsjiXVmDjw3",
                        metadata: {
                            link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
                            album_name: null,
                            album_link: null,
                            artists: [
                                {
                                    name: "J. Karjalainen & Mustat Lasit",
                                    link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                                },
                            ],
                        },
                        tracks: [
                            {
                                id: 1,
                                name: "Doris - 2003 Digital Remaster",
                                spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
                                spotify_resource_uri: "spotify:track:2nhdnaKozd5RGZc0TJCtmM",
                                metadata: {
                                    link: "https://open.spotify.com/track/2nhdnaKozd5RGZc0TJCtmM",
                                    album_name: "Doris",
                                    album_link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
                                    artists: [
                                        {
                                            name: "J. Karjalainen & Mustat Lasit",
                                            link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                                        },
                                    ],
                                },
                                duration_ms: 211080,
                            },
                            {
                                id: 2,
                                name: "Mikä Mahtaa Olla In? - 2003 Digital Remaster",
                                spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
                                spotify_resource_uri: "spotify:track:3IPwjDnXbVZZt8LCjxLee5",
                                metadata: {
                                    link: "https://open.spotify.com/track/3IPwjDnXbVZZt8LCjxLee5",
                                    album_name: "Doris",
                                    album_link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
                                    artists: [
                                        {
                                            name: "J. Karjalainen & Mustat Lasit",
                                            link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                                        },
                                    ],
                                },
                                duration_ms: 173960,
                            },
                            {
                                id: 3,
                                name: "Älä Soita Minulle - 2003 Digital Remaster",
                                spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
                                spotify_resource_uri: "spotify:track:3v0UuWczdVinoz5JnVQ2Tv",
                                metadata: {
                                    link: "https://open.spotify.com/track/3v0UuWczdVinoz5JnVQ2Tv",
                                    album_name: "Doris",
                                    album_link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
                                    artists: [
                                        {
                                            name: "J. Karjalainen & Mustat Lasit",
                                            link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                                        },
                                    ],
                                },
                                duration_ms: 240626,
                            },
                            {
                                id: 4,
                                name: "Myrskytuuli - 2003 Digital Remaster",
                                spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
                                spotify_resource_uri: "spotify:track:3HEkfWSwu003SuYGwcOtpj",
                                metadata: {
                                    link: "https://open.spotify.com/track/3HEkfWSwu003SuYGwcOtpj",
                                    album_name: "Doris",
                                    album_link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
                                    artists: [
                                        {
                                            name: "J. Karjalainen & Mustat Lasit",
                                            link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                                        },
                                    ],
                                },
                                duration_ms: 170120,
                            },
                            {
                                id: 5,
                                name: "Kotimaa - 2003 Digital Remaster",
                                spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
                                spotify_resource_uri: "spotify:track:63bYtXfi3luZEhMl0TYaDF",
                                metadata: {
                                    link: "https://open.spotify.com/track/63bYtXfi3luZEhMl0TYaDF",
                                    album_name: "Doris",
                                    album_link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
                                    artists: [
                                        {
                                            name: "J. Karjalainen & Mustat Lasit",
                                            link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                                        },
                                    ],
                                },
                                duration_ms: 291360,
                            },
                            {
                                id: 6,
                                name: "Tähdenlento - 2003 Digital Remaster",
                                spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
                                spotify_resource_uri: "spotify:track:1trERhk965ofGs1LXn63eB",
                                metadata: {
                                    link: "https://open.spotify.com/track/1trERhk965ofGs1LXn63eB",
                                    album_name: "Doris",
                                    album_link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
                                    artists: [
                                        {
                                            name: "J. Karjalainen & Mustat Lasit",
                                            link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                                        },
                                    ],
                                },
                                duration_ms: 161703,
                            },
                            {
                                id: 7,
                                name: "Blues On Mun Kaveri - 2003 Digital Remaster",
                                spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
                                spotify_resource_uri: "spotify:track:0R15DGT9EcbsFZTG0ZR7w9",
                                metadata: {
                                    link: "https://open.spotify.com/track/0R15DGT9EcbsFZTG0ZR7w9",
                                    album_name: "Doris",
                                    album_link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
                                    artists: [
                                        {
                                            name: "J. Karjalainen & Mustat Lasit",
                                            link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                                        },
                                    ],
                                },
                                duration_ms: 205653,
                            },
                            {
                                id: 8,
                                name: "Iltapäivän Ratoksi - 2003 Digital Remaster",
                                spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
                                spotify_resource_uri: "spotify:track:47xqHzRRaG8xuAod4MpwIc",
                                metadata: {
                                    link: "https://open.spotify.com/track/47xqHzRRaG8xuAod4MpwIc",
                                    album_name: "Doris",
                                    album_link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
                                    artists: [
                                        {
                                            name: "J. Karjalainen & Mustat Lasit",
                                            link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                                        },
                                    ],
                                },
                                duration_ms: 180080,
                            },
                            {
                                id: 9,
                                name: "Soulbeibi - 2003 Digital Remaster",
                                spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
                                spotify_resource_uri: "spotify:track:0McOaAsK3oPy0X4XZtESls",
                                metadata: {
                                    link: "https://open.spotify.com/track/0McOaAsK3oPy0X4XZtESls",
                                    album_name: "Doris",
                                    album_link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
                                    artists: [
                                        {
                                            name: "J. Karjalainen & Mustat Lasit",
                                            link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                                        },
                                    ],
                                },
                                duration_ms: 238560,
                            },
                            {
                                id: 10,
                                name: "Oi Mikä Ihana Ilta - 2003 Digital Remaster",
                                spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
                                spotify_resource_uri: "spotify:track:5vYcHNT0mH00qQcgPM8TSc",
                                metadata: {
                                    link: "https://open.spotify.com/track/5vYcHNT0mH00qQcgPM8TSc",
                                    album_name: "Doris",
                                    album_link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
                                    artists: [
                                        {
                                            name: "J. Karjalainen & Mustat Lasit",
                                            link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                                        },
                                    ],
                                },
                                duration_ms: 241360,
                            },
                        ],
                    },
                ],
                user: mockMeData,
            },
        ],
        currently_playing: {
            name: "Soulbeibi - 2003 Digital Remaster",
            spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b2732d5bb55dd4d1cb7eafef984b",
            spotify_resource_uri: "spotify:track:0McOaAsK3oPy0X4XZtESls",
            metadata: {
                link: "https://open.spotify.com/track/0McOaAsK3oPy0X4XZtESls",
                album_name: "Doris",
                album_link: "https://open.spotify.com/album/0ey6IpLrWoRlsjiXVmDjw3",
                artists: [
                    {
                        name: "J. Karjalainen & Mustat Lasit",
                        link: "https://open.spotify.com/artist/5fd9qkcJWbNiFtlGGaoVIr",
                    },
                ],
            },
            duration_ms: 238560,
        },
        owner: mockMeData,
        is_active: true,
    }
}

export const mockedTrackPoolData: Pool = {
    users: [
        {
            tracks: [
                {
                    id: 1,
                    name: "Hauki",
                    spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b273ab00476f3bf0c7eca81ae6ed",
                    spotify_resource_uri: "spotify:track:7f05wyGvli2YmljnP2DohZ",
                    metadata: {
                        link: "https://open.spotify.com/track/4sCKrDwVwsBOCa5TTiZO56",
                        album_name: "Kroketti",
                        album_link: "https://open.spotify.com/album/4f7660RsgvuUEnkgPyCErS",
                        artists: [
                            {
                                name: "Ultra Bra",
                                link: "https://open.spotify.com/artist/627dKDcsgfO25s2ScC4sgQ",
                            },
                        ],
                    },
                    duration_ms: 204866,
                },
                {
                    id: 2,
                    name: "Itket ja kuuntelet",
                    spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b273ab00476f3bf0c7eca81ae6ed",
                    spotify_resource_uri: "spotify:track:7f05wyGvli2YmljnP2Doh",
                    metadata: {
                        link: "https://open.spotify.com/track/1P1w8EoqzM63BlCuAS3GHE",
                        album_name: "Vesireittejä",
                        album_link: "https://open.spotify.com/album/6tkkfk8gUjDsWktoeSBwwj",
                        artists: [
                            {
                                name: "Ultra Bra",
                                link: "https://open.spotify.com/artist/627dKDcsgfO25s2ScC4sgQ",
                            },
                        ],
                    },
                    duration_ms: 204866,
                },
            ],
            collections: [],
            user: mockMeData,
        },
    ],
    currently_playing: {
        name: "Itket ja kuuntelet",
        spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b273ab00476f3bf0c7eca81ae6ed",
        spotify_resource_uri: "spotify:track:7f05wyGvli2YmljnP2DohZ",
        metadata: {
            link: "https://open.spotify.com/track/1P1w8EoqzM63BlCuAS3GHE",
            album_name: "Vesireittejä",
            album_link: "https://open.spotify.com/album/6tkkfk8gUjDsWktoeSBwwj",
            artists: [
                {
                    name: "Ultra Bra",
                    link: "https://open.spotify.com/artist/627dKDcsgfO25s2ScC4sgQ",
                },
            ],
        },
        duration_ms: 204866,
    },
    owner: mockMeData,
    is_active: true,
}

export const createMockedTrackPoolData = (): Pool => {
    return {
        users: [
            {
                tracks: [
                    {
                        id: 1,
                        name: "Hauki",
                        spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b273ab00476f3bf0c7eca81ae6ed",
                        spotify_resource_uri: "spotify:track:7f05wyGvli2YmljnP2DohZ",
                        metadata: {
                            link: "https://open.spotify.com/track/4sCKrDwVwsBOCa5TTiZO56",
                            album_name: "Kroketti",
                            album_link: "https://open.spotify.com/album/4f7660RsgvuUEnkgPyCErS",
                            artists: [
                                {
                                    name: "Ultra Bra",
                                    link: "https://open.spotify.com/artist/627dKDcsgfO25s2ScC4sgQ",
                                },
                            ],
                        },
                        duration_ms: 204866,
                    },
                    {
                        id: 2,
                        name: "Itket ja kuuntelet",
                        spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b273ab00476f3bf0c7eca81ae6ed",
                        spotify_resource_uri: "spotify:track:7f05wyGvli2YmljnP2Doh",
                        metadata: {
                            link: "https://open.spotify.com/track/1P1w8EoqzM63BlCuAS3GHE",
                            album_name: "Vesireittejä",
                            album_link: "https://open.spotify.com/album/6tkkfk8gUjDsWktoeSBwwj",
                            artists: [
                                {
                                    name: "Ultra Bra",
                                    link: "https://open.spotify.com/artist/627dKDcsgfO25s2ScC4sgQ",
                                },
                            ],
                        },
                        duration_ms: 204866,
                    },
                ],
                collections: [],
                user: mockMeData,
            },
        ],
        currently_playing: {
            name: "Itket ja kuuntelet",
            spotify_icon_uri: "https://i.scdn.co/image/ab67616d0000b273ab00476f3bf0c7eca81ae6ed",
            spotify_resource_uri: "spotify:track:7f05wyGvli2YmljnP2DohZ",
            metadata: {
                link: "https://open.spotify.com/track/1P1w8EoqzM63BlCuAS3GHE",
                album_name: "Vesireittejä",
                album_link: "https://open.spotify.com/album/6tkkfk8gUjDsWktoeSBwwj",
                artists: [
                    {
                        name: "Ultra Bra",
                        link: "https://open.spotify.com/artist/627dKDcsgfO25s2ScC4sgQ",
                    },
                ],
            },
            duration_ms: 204866,
        },
        owner: mockMeData,
        is_active: true,
    }
}

export const mockedSkippedPoolData: Pool = {
    ...createMockedCollectionPoolData(),
    currently_playing: mockedCollectionPoolData.users[0].collections[0].tracks[2],
}
