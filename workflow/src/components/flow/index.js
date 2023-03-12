import React from 'react'
import Control from './controls/template'
import { cases } from '../../lib/data-type'
import controls from '../../lib/data'

export default function App() {
    const data = new controls['Sequence']()
    data.hideCollapse = true
    data.AddActivity(new controls['Switch']())
    data.AddActivity(new controls['TryCatch']())
    data.AddActivity(new controls['If']())

    return (
        <div className="main-flow">
            <Control control={data} disableDraggable={true} />
            <datalist id="cases-value">
                {
                    cases.map((c, index) => (
                        <option key={index}>{ c }</option>
                    ))
                }
            </datalist>
        </div>
    )
}