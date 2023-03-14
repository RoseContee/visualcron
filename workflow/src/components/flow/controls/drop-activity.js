import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCaretDown } from '@fortawesome/free-solid-svg-icons'
import store from '../../../store'

export default function App({ className, style, hover = true, label, placeholder, onAdd }) {
    const [hovered, setHovered] = useState(false)

    const onDragOver = e => {
        e.preventDefault()
        if (store.getState().drag.dragging) setHovered(true)
    }

    const onDragLeave = e => {
        e.preventDefault()
        setHovered(false)
    }

    const onDrop = e => {
        e.preventDefault()
        const control = e.dataTransfer.getData('control')
        setHovered(false)
        onAdd(control)
    }

    return (
        <div className={`drop-activity ${className || ''}`} style={style || {}}
            onDragOver={e => e.preventDefault()} onDrop={onDrop}
        >
            {
                hover &&
                <div className={`hover-area ${hovered ? 'active' : ''}`}
                    onDragOver={onDragOver} onDragLeave={onDragLeave}
                >
                    <p className="m-0"><FontAwesomeIcon icon={faCaretDown} size="2x" /></p>
                    <p className="bg-white py-1 m-0" />
                    <p className="m-0"><FontAwesomeIcon icon={faCaretDown} size="2x" /></p>
                </div>
            }
            {
                label &&
                <div className="text-holder">
                    { placeholder || 'Drop activity here' }
                </div>
            }
        </div>
    )
}