import React from 'react'
import ToolsGroup from './tools-group'
import toolbox from '../../lib/toolbox'

export default function App() {
    return (
        <div className="toolbox-container">
            <ul>
                {
                    toolbox.map((group, index) => (
                        <ToolsGroup key={index} group={group} />
                    ))
                }
            </ul>
        </div>
    )
}