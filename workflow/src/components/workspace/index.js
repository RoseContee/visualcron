import React, { useEffect, useState } from 'react'
import Dialog from './dialog'
import store from '../../store'
import controls from '../../lib/control-types'

const control = new controls['Sequence']()

export default function App() {
    const [rendering, setRendering] = useState(0)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setRendering(store.getState().control.rendering)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    return (
        <div className="workspace">
            <div className="workspace-area">
                <Dialog control={control} root={true} rendering={rendering} />
            </div>
        </div>
    )
}