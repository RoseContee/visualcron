import React, { FC, ReactElement } from 'react'

interface Props {
    icon: string,
    text: string,
    onClick?: Function
}

const ContextMenuItem: FC<Props> = (
    { icon, text, onClick }: Props
): ReactElement => {
    return (
        <div className="menu-item">
            <p onClick={() => onClick && onClick()}>
                <img src={icon} alt={text} /> { text }
            </p>
        </div>
    )
}
export default ContextMenuItem