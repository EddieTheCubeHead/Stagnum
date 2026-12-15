import { CardBase } from "../../../common/components/cards/CardBase.tsx"
import { ReactNode } from "react"
import { PlayIconSvg } from "../../../common/icons/svgs/PlayIconSvg.tsx"
import { IconButton } from "../../../common/icons/IconButton.tsx"
import { useCreatePool } from "../../hooks/useCreatePool.ts"
import { PlayableSpotifyResource } from "../../models/PlayableSpotifyResource.ts"
import { usePoolStore } from "../../../common/stores/poolStore.ts"
import { AddIconSvg } from "../../../common/icons/svgs/AddIconSvg.tsx"
import { useAddToPool } from "../../hooks/useAddToPool.ts"
import { useMutatePool } from "../../../pool/hooks/useMutatePool.ts"
import { useModals } from "../../../common/modals/useModals.ts"
import { CardIcon, CardIconProps } from "../../../common/components/cards/CardIcon.tsx"

interface SearchResourceCardProps {
    resource: PlayableSpotifyResource
    iconSource: CardIconProps
    nameField: ReactNode
}

const CREATE_MUTATION = "create"

export const SearchResourceCard = ({ resource, iconSource, nameField }: SearchResourceCardProps) => {
    const createPool = useCreatePool(resource)
    const { setModal } = useModals()
    const { mutate } = useMutatePool({ mutationFn: createPool, mutationKey: [CREATE_MUTATION] })
    const addToPool = useAddToPool(resource)
    const { pool } = usePoolStore()
    const createPoolOnClick =
        pool === null
            ? () => mutate(undefined)
            : () => setModal({ type: "ConfirmPoolOverwrite", props: { newPoolResource: resource } })
    return (
        <CardBase label={resource.name}>
            <CardIcon {...iconSource} />
            {nameField}
            <div className="grow" />
            <IconButton svg={<AddIconSvg />} onClick={addToPool} label={`Add ${resource.name} to pool`} />
            <IconButton svg={<PlayIconSvg />} onClick={createPoolOnClick} label={`Create pool from ${resource.name}`} />
        </CardBase>
    )
}
