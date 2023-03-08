import React, { useState } from 'react'
import Tool from './tool'

export default ({ group }) => {
    const [open, SetOpen] = useState(true)

    return (
        <li className={`tools-group ${open ? 'show' : ''}`}>
            <p className="tools-group-text" onClick={() => SetOpen(open => !open)}>
                { group.title }
            </p>
            <ul className="tools-menu">
                {
                    group.tools.map((tool, index) => (
                        <Tool key={index} tool={tool} />
                    ))
                }
            </ul>
        </li>
    )
}