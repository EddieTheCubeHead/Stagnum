import { ReactNode } from "react"

interface CardBaseProps {
    children?: ReactNode
    isTopLevel?: boolean
    label?: string
}

export const CardBase = ({ children, isTopLevel, label }: CardBaseProps) => {
    return (
        <li
            aria-label={label}
            className={`bg-elementBackground-2 h-cardHeight w-full min-w-0 flex px-2 rounded-md space-x-2 select-none items-center ${isTopLevel && "pr-3"}`}
        >
            {children}
        </li>
    )
}
