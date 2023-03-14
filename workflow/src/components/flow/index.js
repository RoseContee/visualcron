import React from 'react'
import Control from './controls/template'
import { cases } from '../../lib/data-type'
import controls from '../../lib/data'

export default function App() {
    const data = new controls['Sequence']()
    data.hideCollapse = true

    return (
        <div className="main-flow">
            <Control control={data} disableDraggable={true} />
            <datalist id="cases-value">
                {
                    cases.map((el, index) => (
                        <option key={index}>{ el }</option>
                    ))
                }
            </datalist>
        </div>
    )
}