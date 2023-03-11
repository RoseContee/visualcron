import React from 'react'
import controls from '../../lib/data'

export default function App({ control }) {
    const tool = new controls[control]()

    return (
        <li className="tools-item">
            <p draggable data-control={control}>
                <img src={tool.icon} alt={tool.title} />
                { tool.title }
            </p>
        </li>
    )
}