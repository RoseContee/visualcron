import React, { FC, ReactElement, useState } from 'react'
import Dialog from '../index'
import DropActivity from './drop-activity'
import { BaseClass } from '../../../../lib/control'

interface Props {
    control: BaseClass, className?: string, placeholder?: string, activity: BaseClass | null,
    onAdd?: Function
}

const BlockArea: FC<Props> = (
    {control, className, placeholder, activity, onAdd}: Props
): ReactElement => {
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
                            onAdd={(activity: BaseClass) => onAdd && onAdd(0, activity)}
                            onHover={setHovered}
                        />
                        <Dialog control={activity} />
                        <DropActivity control={control}
                            className="py-1"
                            hover={true}
                            bar={true}
                            onAdd={(activity: BaseClass) => onAdd && onAdd(1, activity)}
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
                    onAdd={(activity: BaseClass) => onAdd && onAdd(0, activity)}
                    onHover={setHovered}
                />
            }
        </div>
    )
}
export default BlockArea