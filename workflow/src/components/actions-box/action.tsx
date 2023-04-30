import React, { FC, ReactElement } from 'react'
import { IActionType, IActionMenuItem } from '../../lib/actions'
import { ACTIONSBOX } from '../../lib/constants'
import { setDragStart, setDragEnd } from '../../lib/utils'


interface Props {
    type: IActionType,
    action: IActionMenuItem
}

const Action: FC<Props> = ({ type, action }: Props): ReactElement => {
    const onDragStart = (e: React.DragEvent<HTMLParagraphElement>) => {
        setDragStart(e, ACTIONSBOX, type)
    }

    const onDragEnd = (e: React.DragEvent<HTMLParagraphElement>) => {
        setDragEnd(e)
    }

    return (
        <li>
            <p className="action-item" title={action.tooltip}
                draggable onDragStart={onDragStart} onDragEnd={onDragEnd}
            >
                <img src={action.icon} className="icon" alt={action.title} />
                { action.title }
            </p>
        </li>
    )
}

export default Action