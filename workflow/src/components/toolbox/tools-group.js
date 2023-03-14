import React, { useState } from 'react'
import Tool from './tool'

export default function App({ group }) {
    const [open, SetOpen] = useState(true)

    return (
        <li className={`tools-group ${open ? 'show' : ''}`}>
            <p className="tools-group-text" onClick={() => SetOpen(open => !open)}>
                { group.title }
            </p>
            <ul className="tools-menu">
                {
                    group.tools.map((el, index) => (
                        <Tool key={index} control={el} />
                    ))
                }
            </ul>
        </li>
    )
}