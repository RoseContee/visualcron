import React from 'react'
import Dialog from './dialog'
import controls from '../../lib/control-types'

export default function App() {
    const control = new controls['Sequence']()

    return (
        <div className="workspace">
            <div className="workspace-area">
                <Dialog control={control} root={true} />
            </div>
        </div>
    )
}