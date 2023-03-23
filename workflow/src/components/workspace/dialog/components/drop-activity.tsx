import React, { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCaretDown } from '@fortawesome/free-solid-svg-icons'
import store from '../../../../store'
import { CONTROLBOX, DIALOG, DRAG_DATA_FORMAT } from '../../../../lib/constants'
import { newControl, setDragEnd } from '../../../../lib/utils'

export default function App({
    control, className, style, hover, label, placeholder, bar,
    onAdd, onHover
}) {
    const [hovered, setHovered] = useState(false)

    useEffect(() => {
        if (onHover) onHover(hovered)
    }, [hovered, onHover])

    const onDragOver = e => {
        e.preventDefault()
        if (hovered) return
        if (store.getState().drag.source) setHovered(true)
    }

    const onDragLeave = e => {
        e.preventDefault()
        setHovered(false)
    }

    const onDrop = e => {
        e.preventDefault()
        setHovered(false)
        const state = store.getState(),
            source = state.drag.source
        if (onAdd && source) {
            const type = e.dataTransfer.getData(DRAG_DATA_FORMAT)
            let activity
            if (source === CONTROLBOX) {
                activity = newControl(type)
            } else if (source === DIALOG) {
                const index = parseInt(type),
                    root = control.GetRoot()
                activity = root.SearchActivity(index)
            }
            onAdd(activity)
            setDragEnd(e)
        }
    }

    return (
        <div className={`drop-activity ${className || ''} ${hovered ? 'active' : ''}`}
            style={style || {}}
            onDragOver={onDragOver} onDragLeave={onDragLeave} onDrop={onDrop}
        >
            {
                !bar && hover &&
                <div className="hover-area">
                    <p className="m-0"><FontAwesomeIcon icon={faCaretDown} size="2x" /></p>
                    <div className="bar-area" />
                    <p className="m-0"><FontAwesomeIcon icon={faCaretDown} size="2x" /></p>
                </div>
            }
            {
                !bar && label &&
                <div className="text-holder">{ placeholder || 'Drop activity here' }</div>
            }
            {
                bar &&
                <div className="bar-area"/>
            }
        </div>
    )
}