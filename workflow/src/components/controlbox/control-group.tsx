import React, { FC, ReactElement, useState } from 'react'
import Control from './control'
import { IControlGroup, IControlType, IControlItem } from '../../lib/control'

interface Props {
    group: IControlGroup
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
                            type={type as IControlType}
                            control={group.controls[type as IControlType] as IControlItem}
                        />
                    ))
                }
            </ul>
        </li>
    )
}
export default ControlGroup