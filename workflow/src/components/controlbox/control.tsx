import React, { FC, ReactElement } from 'react'
import { ControlData } from '../../lib/control'
import { CONTROLBOX } from '../../lib/constants'
import { setDragStart, setDragEnd } from '../../lib/utils'

interface Props {
    type: string
}

const Control: FC<Props> = ({ type }: Props): ReactElement => {
    const control = ControlData[type as keyof typeof ControlData]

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