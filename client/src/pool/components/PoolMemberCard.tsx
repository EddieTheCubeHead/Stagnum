import { CardBase } from "../../common/components/cards/CardBase.tsx"
import { PoolMember } from "../../common/models/PoolMember.ts"
import { DeleteIconSvg } from "../../common/icons/svgs/DeleteIconSvg.tsx"
import { CollapseIconButton } from "../../common/components/CollapseIconButton.tsx"
import { CardText } from "../../common/components/cards/CardText.tsx"
import { Size } from "../../common/constants/size.ts"
import { IconButton } from "../../common/icons/IconButton.tsx"
import { useDeletePoolContent } from "../hooks/useDeletePoolContent.ts"
import { PromotePoolTrackIconButton } from "./PromotePoolTrackIconButton.tsx"
import { useMutatePool } from "../hooks/useMutatePool.ts"
import { CardIcon } from "../../common/components/cards/CardIcon.tsx"
import { ResourceWithArtistNameField } from "../../common/components/cards/ResourceWithArtistNameField.tsx"

interface PoolMemberParentExtraProps {
    setOpen: (open: boolean) => void
    open: boolean
}

interface PoolMemberCardProps {
    poolMember: PoolMember
    parentProps?: PoolMemberParentExtraProps
    isTopLevel?: boolean
    isOwnedByCurrentUser: boolean
}

const MUTATION_DELETE = "delete"

export const PoolMemberCard = ({ poolMember, parentProps, isTopLevel, isOwnedByCurrentUser }: PoolMemberCardProps) => {
    const { mutationFn, optimisticOperation } = useDeletePoolContent(poolMember)
    const { mutate } = useMutatePool({ mutationFn, optimisticOperation, mutationKey: [MUTATION_DELETE] })
    return (
        <CardBase isTopLevel={isTopLevel} label={poolMember.name}>
            {parentProps && (
                <CollapseIconButton open={parentProps.open} setOpen={parentProps.setOpen} category={poolMember.name} />
            )}
            <CardIcon
                iconName={poolMember.metadata.album_name ?? poolMember.name}
                iconPictureLink={poolMember.spotify_icon_uri}
                iconResourceHref={poolMember.metadata.album_link ?? poolMember.metadata.link}
            />
            {poolMember.metadata.artists && poolMember.metadata.artists.length > 0 ? (
                <ResourceWithArtistNameField
                    track={{ name: poolMember.name, link: poolMember.metadata.link }}
                    artists={poolMember.metadata.artists}
                />
            ) : (
                <CardText
                    title={poolMember.name}
                    text={poolMember.name}
                    size={Size.s}
                    link={poolMember.metadata.link}
                />
            )}
            <div className="grow"></div>
            <PromotePoolTrackIconButton poolMember={poolMember} disabled={!isOwnedByCurrentUser} />
            <IconButton
                svg={<DeleteIconSvg label={`Delete ${poolMember.name}`} />}
                onClick={() => mutate(undefined)}
                disabled={!isOwnedByCurrentUser}
            />
        </CardBase>
    )
}
