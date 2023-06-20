import React, { FC, ReactElement } from 'react'
import { ActionService } from '../../services'
import { IActionMenuItem } from '../../types'


interface Props {
    menu: IActionMenuItem
}

const Action: FC<Props> = ({ menu }: Props): ReactElement => {
    const onDragStart = (e: React.DragEvent<HTMLParagraphElement>) => {
        ActionService.dragStart(e, ActionService.ACTIONS_BOX, menu.type)
    }

    const onDragEnd = (e: React.DragEvent<HTMLParagraphElement>) => {
        ActionService.dragEnd(e)
    }

    return (
        <li>
            <p className="action-item"
                title={menu.tooltip}
                draggable
                onDragStart={onDragStart}
                onDragEnd={onDragEnd}
            >
                <img src={menu.icon} className="icon" alt={menu.title} />
                { menu.title }
            </p>
        </li>
    )
}

export default Action