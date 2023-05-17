import React, { FC, ReactElement } from 'react'


interface Props {
    className?: string
    icon: string
    title: string
    onClick?: Function
}

const SidePanel: FC<Props> = (
    { className, icon, title, onClick }: Props
): ReactElement => {

    return (
        <div className={`side-panel ${className}`}>
            <div className="panel-area">
                <p className="side-button"
                    onClick={() => onClick && onClick()}
                >
                    <img src={icon} alt="" />
                    { title }
                </p>
            </div>
        </div>
    )
}

export default SidePanel