import React from 'react'
import Dialog from './dialog'
import controls from '../../lib/control-types'
import { cases } from '../../lib/constants'

export default function App() {
    const control = new controls['Sequence']()

    return (
        <div className="workspace">
            <div className="workspace-area">
                <Dialog control={control} root={true} />
            </div>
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