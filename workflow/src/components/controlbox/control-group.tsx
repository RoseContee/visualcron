import React, { FC, ReactElement, useState } from 'react'
import Control from './control'

interface Props {
    title: string,
    controls: Array<string>
}

const ControlGroup: FC<Props> = ({ title, controls}: Props): ReactElement => {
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
                    controls.map((el, index) => (
                        <Control key={index} type={el} />
                    ))
                }
            </ul>
        </li>
    )
}
export default ControlGroup