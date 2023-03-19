import React from 'react'
import store from '../../store'
import controls from '../../lib/control-types'

export default function App({ type }) {
    const control = new controls[type]()

    const onDragStart = e => {
        store.dispatch({
            type: 'drag/Start',
            payload: 'controlbox'
        })
        e.dataTransfer.setData('dragging', type)
        e.dataTransfer.effectAllowed = 'copy'
    }

    const onDragEnd = e => {
        store.dispatch({
            type: 'drag/End'
        })
        e.dataTransfer.clearData('dragging')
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