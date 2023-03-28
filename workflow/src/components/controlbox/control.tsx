import React, { FC, ReactElement } from 'react'
import { ControlType, ControlItemDataType } from '../../lib/control'
import { CONTROLBOX } from '../../lib/constants'
import { setDragStart, setDragEnd } from '../../lib/utils'

interface Props {
    type: ControlType,
    control: ControlItemDataType
}

const Control: FC<Props> = ({ type, control }: Props): ReactElement => {
    const onDragStart = (e: React.DragEvent<HTMLParagraphElement>) => {
        setDragStart(e, CONTROLBOX, type)
    }

    const onDragEnd = (e: React.DragEvent<HTMLParagraphElement>) => {
        setDragEnd(e)
    }

    return (
        <li>
            <p className="control-item" title={control.tooltip}
                draggable onDragStart={onDragStart} onDragEnd={onDragEnd}
            >
                <img src={control.icon} className="icon" alt={control.title} />
                { control.title }
            </p>
        </li>
    )
}
export default Control