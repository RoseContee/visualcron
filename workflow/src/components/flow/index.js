import React from 'react'
import Control from './controls/template'
import controls from '../../lib/data'

export default function App() {
    const data = new controls['Sequence']()
    data.hideCollapse = true
    data.AddActivity(new controls['If']())
    data.AddActivity(new controls['Switch']())

    return (
        <div className="main-flow">
            <Control control={data} disableDraggable={true} />
        </div>
    )
}