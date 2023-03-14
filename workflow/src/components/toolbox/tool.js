import React from 'react'
import store from '../../store'
import controls from '../../lib/data'

export default function App({ control }) {
    const tool = new controls[control]()

    const onDragStart = e => {
        e.dataTransfer.setData('control', control)
        e.dataTransfer.effectAllowed = 'copy'
        store.dispatch({type: 'drag/dragStart'})
    }

    const onDragEnd = e => {
        e.dataTransfer.clearData('control')
        e.dataTransfer.effectAllowed = 'none'
        e.dataTransfer.dropEffect = 'none'
        store.dispatch({type: 'drag/dragEnd'})
    }

    return (
        <li className="tools-item">
            <p draggable onDragStart={onDragStart} onDragEnd={onDragEnd}>
                <img src={tool.icon} className="icon" alt={tool.title} />
                { tool.title }
            </p>
        </li>
    )
}