export interface CardIconProps {
    iconPictureLink: string
    iconResourceHref: string
    iconName: string
}

export const CardIcon = ({ iconPictureLink, iconResourceHref, iconName }: CardIconProps) => {
    return (
        <a href={iconResourceHref} id={iconName} target="_blank">
            <img
                src={iconPictureLink}
                alt={iconName}
                className="h-iconSize w-iconSize pointer-events-none select-none"
            />
        </a>
    )
}
