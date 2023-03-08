import React from 'react'

export default ({ tool }) => {
    return (
        <li className="tools-item">
            <p draggable={true}>
                <img src={tool.icon} alt={tool.title} />
                <span className="ps-1">{ tool.title }</span>
            </p>
        </li>
    )
}