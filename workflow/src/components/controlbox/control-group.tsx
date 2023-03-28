import React, { FC, ReactElement, useState } from 'react'
import Control from './control'
import { ControlMenuGroup } from '../../lib/data-types'

interface Props {
    title: string,
    prefix: string,
    controls: ControlMenuGroup
}

const ControlGroup: FC<Props> = ({ title, prefix, controls}: Props): ReactElement => {
    const [active, setActive] = useState(true)

    return (
        <li className={`controls-group ${active ? 'active' : ''}`}>
            <p className="controls-group-title"
                onClick={() => setActive(active => !active)}
            >
                { title }
            </p>
            <ul className="controls-list">
                {
                    Object.keys(controls).map((type, index) => (
                        <Control key={index}
                            type={prefix + type}
                            control={controls[type]}
                        />
                    ))
                }
            </ul>
        </li>
    )
}
export default ControlGroup