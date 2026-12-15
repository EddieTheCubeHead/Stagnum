import { SharePoolIconSvg } from "../../common/icons/svgs/SharePoolIconSvg.tsx"
import { Size } from "../../common/constants/size.ts"
import { JoinPoolIconSvg } from "../../common/icons/svgs/JoinPoolIconSvg.tsx"
import { IconButton } from "../../common/icons/IconButton.tsx"
import { ToolBarHighlightedButton } from "./ToolBarHighlightedButton.tsx"
import { SearchIconSvg } from "../../common/icons/svgs/SearchIconSvg.tsx"
import { ToolBarClearPoolButton } from "./ToolBarClearPoolButton.tsx"
import { ToolBarState } from "../types/toolBarState.ts"
import { usePoolStore } from "../../common/stores/poolStore.ts"

interface ToolBarButtonProps {
    setState: (state: ToolBarState) => void
}

export const ToolBarButtons = ({ setState }: ToolBarButtonProps) => {
    const { pool } = usePoolStore()
    const hasPool = !!pool

    return (
        <div className="flex grow">
            <li className="flex basis-1/4 items-center justify-center">
                <IconButton
                    svg={<SharePoolIconSvg />}
                    size={Size.l}
                    onClick={() => setState("share")}
                    disabled={!hasPool}
                />
            </li>
            <li className="flex basis-1/4 items-center justify-center">
                <ToolBarHighlightedButton svg={<SearchIconSvg />} onClick={() => setState("search")} />
            </li>
            <li className="flex basis-1/4 items-center justify-center">
                <IconButton svg={<JoinPoolIconSvg />} size={Size.l} onClick={() => setState("join")} />
            </li>
            <li className="flex basis-1/4 items-center justify-center">
                <ToolBarClearPoolButton />
            </li>
        </div>
    )
}
