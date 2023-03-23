import React, { useState } from 'react'
import Dialog from '../index'
import DropActivity from './drop-activity'
import { Base } from '../../../../lib/control-types'

export default function BlockArea(
    {control, className, placeholder, activity, onAdd}
        : {control: Base, className?: string, placeholder?: string, activity: Base | null,
            onAdd?: Function
        }
) {
    const [hovered, setHovered] = useState(false)

    return (
        <div className={`activity-frame ${className || ''} ${hovered ? 'active' : ''}`}>
            {
                activity ?
                <div className="d-flex justify-content-center">
                    <div>
                        <DropActivity control={control}
                            className="py-1"
                            hover={true}
                            bar={true}
                            onAdd={(activity: Base) => onAdd && onAdd(0, activity)}
                            onHover={setHovered}
                        />
                        <Dialog control={activity} />
                        <DropActivity control={control}
                            className="py-1"
                            hover={true}
                            bar={true}
                            onAdd={(activity: Base) => onAdd && onAdd(1, activity)}
                            onHover={setHovered}
                        />
                    </div>
                </div>
                :
                <DropActivity control={control}
                    className="d-flex align-items-center h-100 py-2"
                    hover={false}
                    label={true}
                    placeholder={placeholder}
                    onAdd={(activity: Base) => onAdd && onAdd(0, activity)}
                    onHover={setHovered}
                />
            }
        </div>
    )
}