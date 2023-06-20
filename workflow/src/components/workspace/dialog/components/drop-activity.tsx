import React, { FC, CSSProperties, ReactElement, useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCaretDown } from '@fortawesome/free-solid-svg-icons'
import { useAppSelector } from '../../../../store'
import { getDragSource } from '../../../../store/action'
import { Action, ActionService } from '../../../../services'


interface Props {
    action: Action, className?: string, style?: CSSProperties, hover?: boolean,
    label?: boolean, placeholder?: string, bar?: boolean,
    onAdd?: Function, onHover?: Function, onContextMenu?: Function
}

const DropActivity: FC<Props> = (
    {
        action, className, style, hover, label, placeholder, bar,
        onAdd, onHover, onContextMenu
    }: Props
): ReactElement => {
    const dragSource = useAppSelector(getDragSource),
        [hovered, setHovered] = useState(false)

    useEffect(() => {
        if (onHover) onHover(hovered)
    }, [hovered, onHover])

    const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        if (hovered) return
        if (dragSource) setHovered(true)
    }

    const onDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        setHovered(false)
    }

    const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        setHovered(false)
        if (onAdd && dragSource) {
            const activity = ActionService.dropActivity(e, dragSource, action.guid)
            if (activity) {
                onAdd(activity)
                ActionService.selectAction(activity.guid)
            }
            ActionService.dragEnd(e)
        }
    }

    return (
        <div className={
                'drop-activity '
                + (className || '')
                + (hovered ? ' active' : '')
            }
            style={style}
            onDragOver={onDragOver} onDragLeave={onDragLeave} onDrop={onDrop}
            onContextMenu={() => onContextMenu && onContextMenu()}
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