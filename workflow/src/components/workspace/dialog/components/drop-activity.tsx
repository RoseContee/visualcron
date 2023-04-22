import React, { FC, CSSProperties, ReactElement, useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCaretDown } from '@fortawesome/free-solid-svg-icons'
import store, { selectAction } from '../../../../store'
import { Base, IActionType, newAction } from '../../../../lib/actions'
import { ACTIONSBOX, DIALOG, DRAG_DATA_FORMAT } from '../../../../lib/constants'
import { setDragEnd } from '../../../../lib/utils'


interface Props {
    action: Base, className?: string, style?: CSSProperties, hover?: boolean,
    label?: boolean, placeholder?: string, bar?: boolean,
    onAdd?: Function, onHover?: Function
}

const DropActivity: FC<Props> = (
    {action, className, style, hover, label, placeholder, bar, onAdd, onHover}: Props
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
            let activity: Base | undefined
            if (source === ACTIONSBOX) {
                activity = newAction(type as IActionType)
            } else if (source === DIALOG) {
                const index = parseInt(type)
                if (index !== action.index) {
                    const root = action.Root()
                    activity = root.Search(index)
                }
            }
            if (activity) {
                onAdd(activity)
                selectAction(activity.index)
                console.log(activity.index)
            }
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