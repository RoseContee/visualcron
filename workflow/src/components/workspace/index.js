import React from 'react'
import Dialog from './dialog'
import controls from '../../lib/control-types'
import { cases } from '../../lib/constants'

export default function App() {
    const data = new controls['Sequence']()
    return (
        <div className="workspace">
            <Dialog data={data} draggable={false} collapsable={false} />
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