import React, { FC, ReactElement, useState } from 'react'
import Action from './action'
import { IActionGroup, IActionType, IActionMenuItem } from '../../lib/actions'


interface Props {
    group: IActionGroup
}

const ActionGroup: FC<Props> = ({ group }: Props): ReactElement => {
    const [active, setActive] = useState(true)

    return (
        <li className={`action-group ${active ? 'active' : ''}`}>
            <p className="action-group-title"
                onClick={() => setActive(active => !active)}
            >
                { group.title }
            </p>
            <ul className="action-list">
                {
                    Object.keys(group.actions).map((type, index) => (
                        <Action key={index}
                            type={type as IActionType}
                            action={group.actions[type as IActionType] as IActionMenuItem}
                        />
                    ))
                }
            </ul>
        </li>
    )
}

export default ActionGroup