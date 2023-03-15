import React from 'react'
import store from '../../store'
import controls from '../../lib/control-types'

export default function App({ name }) {
    const control = new controls[name]()

    const onDragStart = e => {
        e.dataTransfer.setData('control', name)
        e.dataTransfer.effectAllowed = 'copy'
        store.dispatch({
            type: 'drag/Start',
            payload: 'controlbox'
        })
    }

    const onDragEnd = e => {
        e.dataTransfer.clearData('control')
        e.dataTransfer.effectAllowed = 'none'
        e.dataTransfer.dropEffect = 'none'
        store.dispatch({
            type: 'drag/End'
        })
    }

    return (
        <li>
            <p className="control-item" draggable
                onDragStart={onDragStart} onDragEnd={onDragEnd}
            >
                <img src={control.icon} className="icon" alt={control.title} />
                { control.title }
            </p>
        </li>
    )
}