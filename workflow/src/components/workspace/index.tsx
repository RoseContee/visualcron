import React from 'react'
import Dialog from './dialog'
import { newControl } from '../../lib/utils'

const control = newControl('Sequence')

export default function Workspace() {
    return (
        <div className="workspace">
            <div className="workspace-area">
                <Dialog control={control} root={true} />
            </div>
        </div>
    )
}