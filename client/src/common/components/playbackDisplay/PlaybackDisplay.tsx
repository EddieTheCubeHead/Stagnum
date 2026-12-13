import { usePoolStore } from "../../stores/poolStore.ts"
import { CardText } from "../cards/CardText.tsx"
import { Size } from "../../constants/size.ts"
import { SkipIconSvg } from "../../icons/svgs/SkipIconSvg.tsx"
import { IconButton } from "../../icons/IconButton.tsx"
import { useSkipCallback } from "../../hooks/useSkipCallback.ts"
import { useCallback } from "react"
import { TogglePlaybackStateButton } from "./TogglePlaybackStateButton.tsx"
import { useMeQuery } from "../../hooks/useMeQuery.ts"
import { CardIcon } from "../cards/CardIcon.tsx"

export const PlaybackDisplay = () => {
    const { pool } = usePoolStore()
    const { user } = useMeQuery()
    const skipCallback = useCallback(useSkipCallback(), [pool])
    const isOwnPool = pool?.owner.spotify_id === user?.spotify_id
    if (!pool?.currently_playing) {
        return null
    }
    return (
        <div className="min-w-56 max-w-96 h-bigCardHeight flex items-center grow bg-elementBackground-1 border-2 border-accent rounded-xl z-30 px-4 space-x-2 select-none pointer-events-auto">
            <TogglePlaybackStateButton />
            <CardIcon
                iconPictureLink={pool.currently_playing.spotify_icon_uri}
                iconResourceHref={pool.currently_playing.metadata.album_link!}
                iconName={pool.currently_playing.metadata.album_name!}
            />
            <CardText
                size={Size.s}
                text={pool.currently_playing.name}
                title={pool.currently_playing.name}
                link={pool.currently_playing.metadata.link}
            />
            <div className="grow" />
            <IconButton svg={<SkipIconSvg />} onClick={() => skipCallback()} disabled={!pool.is_active || !isOwnPool} />
        </div>
    )
}
