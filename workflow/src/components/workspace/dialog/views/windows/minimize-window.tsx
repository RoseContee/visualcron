import React, { useEffect } from 'react'
import { Base } from '../../../../../lib/control-types'

export default function MinimizeWindow({ control }: {control: Base}) {
    const data = control.data

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
    }

    return (
        <>
            <div className="text-center">
                <span className="text-link">Click to select</span>
            </div>
        </>
    )
}