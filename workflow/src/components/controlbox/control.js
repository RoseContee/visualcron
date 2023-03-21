import React from 'react'
import controls from '../../lib/control-types'
import { CONTROLBOX } from '../../lib/constants'
import { setDragStart, setDragEnd } from '../../lib/utils'

export default function App({ type }) {
    const control = new controls[type]()

    const onDragStart = e => {
        setDragStart(e, CONTROLBOX, type)
    }

    const onDragEnd = e => {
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