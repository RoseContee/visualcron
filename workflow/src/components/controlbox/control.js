import React from 'react'
import {
    dragStart as dragStartControl, dragEnd as dragEndControl
} from '../../store'
import { CONTROLBOX, DRAG_DATA_FORMAT } from '../../lib/constants'
import controls from '../../lib/control-types'

export default function App({ type }) {
    const control = new controls[type]()

    const onDragStart = e => {
        dragStartControl(CONTROLBOX)
        e.dataTransfer.setData(DRAG_DATA_FORMAT, type)
        e.dataTransfer.effectAllowed = 'copy'
    }

    const onDragEnd = e => {
        dragEndControl()
        e.dataTransfer.clearData(DRAG_DATA_FORMAT)
        e.dataTransfer.effectAllowed = 'none'
        e.dataTransfer.dropEffect = 'none'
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