import React, { useState } from 'react'
import Control from './control'

export default function App({ title, controls }) {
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
                        <Control key={index} name={el} />
                    ))
                }
            </ul>
        </li>
    )
}