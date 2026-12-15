export interface CardIconProps {
    iconPictureLink: string
    iconResourceHref: string
    iconName: string
}

export const CardIcon = ({ iconPictureLink, iconResourceHref, iconName }: CardIconProps) => {
    return (
        <a
            className="min-h-iconSize max-h-iconSize min-w-iconSize max-w-iconSize"
            href={iconResourceHref}
            id={iconName}
            target="_blank"
        >
            <img src={iconPictureLink} alt={iconName} />
        </a>
    )
}
