import React, { FC, ReactElement, useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCaretDown } from '@fortawesome/free-solid-svg-icons'
import store from '../../../../store'
import { BaseClass } from '../../../../lib/control'
import { CONTROLBOX, DIALOG, DRAG_DATA_FORMAT } from '../../../../lib/constants'
import { newControl } from '../../../../lib/control'
import { setDragEnd } from '../../../../lib/utils'

interface Props {
    control: BaseClass, className?: string, style?: React.CSSProperties, hover?: boolean,
    label?: boolean, placeholder?: string, bar?: boolean,
    onAdd?: Function, onHover?: Function
}

const DropActivity: FC<Props> = (
    {control, className, style, hover, label, placeholder, bar, onAdd, onHover}: Props
): ReactElement => {
    const [hovered, setHovered] = useState(false)

    useEffect(() => {
        if (onHover) onHover(hovered)
    }, [hovered, onHover])

    const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        if (hovered) return
        if (store.getState().drag.source) setHovered(true)
    }

    const onDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        setHovered(false)
    }

    const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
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
                activity = root.Search(index)
            }
            if (activity) onAdd(activity)
            setDragEnd(e)
        }
    }

    return (
        <div className={`drop-activity ${className || ''} ${hovered ? 'active' : ''}`}
            style={style}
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
export default DropActivity