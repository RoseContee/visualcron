import React from 'react'
import controls from '../../lib/control-types'
import { CONTROLBOX } from '../../lib/constants'
import { setDragStart, setDragEnd } from '../../lib/utils'

export default function Control({ type }: { type: string }) {
    const control = new controls[type as keyof typeof controls](0)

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
