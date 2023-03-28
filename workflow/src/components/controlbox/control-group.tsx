import React, { FC, ReactElement, useState } from 'react'
import Control from './control'
import { ControlGroupMenuType, ControlType, ControlItemDataType } from '../../lib/control'

interface Props {
    group: ControlGroupMenuType
}

const ControlGroup: FC<Props> = ({ group }: Props): ReactElement => {
    const [active, setActive] = useState(true)

    return (
        <li className={`controls-group ${active ? 'active' : ''}`}>
            <p className="controls-group-title"
                onClick={() => setActive(active => !active)}
            >
                { group.title }
            </p>
            <ul className="controls-list">
                {
                    Object.keys(group.controls).map((type, index) => (
                        <Control key={index}
                            type={type as ControlType}
                            control={group.controls[type as ControlType] as ControlItemDataType}
                        />
                    ))
                }
            </ul>
        </li>
    )
}
export default ControlGroup