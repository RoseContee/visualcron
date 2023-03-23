import React from 'react'
import Dialog from './dialog'
import controls from '../../lib/control-types'

const control = new controls['Sequence']()

export default function App() {
    return (
        <div className="workspace">
            <div className="workspace-area">
                <Dialog control={control} root={true} />
            </div>
        </div>
    )
}