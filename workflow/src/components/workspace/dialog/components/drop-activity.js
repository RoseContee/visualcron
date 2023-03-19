import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCaretDown } from '@fortawesome/free-solid-svg-icons'
import store from '../../../../store'
import controls from '../../../../lib/control-types'

export default function App({className, style, hover = true, label, placeholder, bar, onAdd}) {
    const [hovered, setHovered] = useState(false)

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
            const type = e.dataTransfer.getData('dragging')
            if (source === 'controlbox') {
                onAdd(new controls[type](state.control.index))
                store.dispatch({
                    type: 'control/IncreaseIndex'
                })
            } else if (source === 'dialog') {
                console.log(type)
                //onAdd()
            }
        }
    }

    return (
        <div className={`drop-activity ${hovered ? 'active' : ''} ${className || ''}`}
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