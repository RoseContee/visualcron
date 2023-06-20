import React, { FC, ReactElement, useState } from 'react'
import Action from './action'
import { IActionMenuGroup } from '../../types'


interface Props {
    group: IActionMenuGroup
}

const ActionGroup: FC<Props> = ({ group }: Props): ReactElement => {
    const [open, setOpen] = useState(true)

    return (
        <li className={`action-group ${open ? 'open' : ''}`}>
            <p className="action-group-title"
                onClick={() => setOpen(!open)}
            >
                { group.title }
            </p>
            <ul className="action-list">
                {
                    group.items.map((item, index) => (
                        <Action key={index}
                            menu={item}
                        />
                    ))
                }
            </ul>
        </li>
    )
}

export default ActionGroup