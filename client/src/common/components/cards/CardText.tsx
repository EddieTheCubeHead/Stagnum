import { Size } from "../../constants/size.ts"

interface CardTextProps {
    size: Size.xs | Size.s | Size.l
    text: string
    title: string
    link: string
}

export const CardText = ({ size, text, link, title }: CardTextProps) => {
    let textSize = "text-xs min-w-0 truncate text-ellipsis"
    if (size === Size.xs) {
        textSize = "text-xxs font-extralight min-w-0 truncate text-ellipsis"
    } else if (size === Size.l) {
        textSize = "font-semibold text-lg min-w-0 truncate text-ellipsis"
    }
    const textNode = size === Size.xs ? <p>{text}</p> : <h6>{text}</h6>
    return (
        <a href={link} target="_blank" className={`text-text hover:underline ${textSize}`} title={title}>
            {textNode}
        </a>
    )
}
