import React, { FC, ReactElement, useState } from 'react'
import Dialog from '../index'
import DropActivity from './drop-activity'
import { Action } from '../../../../services'


interface Props {
    action: Action, className?: string, placeholder?: string, activity: Action | null,
    onAdd?: Function, onContextMenu?: Function
}

const BlockArea: FC<Props> = (
    {
        action, className, placeholder, activity,
        onAdd, onContextMenu
    }: Props
): ReactElement => {
    const [hovered, setHovered] = useState(false)

    return (
        <div className={`activity-frame ${className || ''} ${hovered ? 'active' : ''}`}>
            {
                activity ?
                <div className="d-flex justify-content-center">
                    <div>
                        <DropActivity action={action}
                            className="py-1"
                            hover={true}
                            bar={true}
                            onAdd={(activity: Action) => onAdd && onAdd(0, activity)}
                            onHover={setHovered}
                            onContextMenu={() => onContextMenu && onContextMenu(0)}
                        />
                        <Dialog action={activity} />
                        <DropActivity action={action}
                            className="py-1"
                            hover={true}
                            bar={true}
                            onAdd={(activity: Action) => onAdd && onAdd(1, activity)}
                            onHover={setHovered}
                            onContextMenu={() => onContextMenu && onContextMenu(1)}
                        />
                    </div>
                </div>
                :
                <DropActivity action={action}
                    className="d-flex align-items-center h-100 py-2"
                    hover={false}
                    label={true}
                    placeholder={placeholder}
                    onAdd={(activity: Action) => onAdd && onAdd(0, activity)}
                    onHover={setHovered}
                    onContextMenu={() => onContextMenu && onContextMenu(0)}
                />
            }
        </div>
    )
}

export default BlockArea