import React, { useEffect, useState } from 'react'
import { Base } from '../../../../../lib/control-types'

import IconVariables from '../../../../../assets/images/icons/variables.png'

export default function Throw({ control }: {control: Base}) {
    const data = control.data,
        [exception, setException] = useState(data.exception)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setException(data.exception)
    }

    const onExceptionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        control.UpdateException(e.target.value)
        resetLayout()
    }

    return (
        <div className="input-group">
            <span className="input-group-text pe-1">Exception:</span>
            <input type="text" className="form-control"
                value={exception}
                onChange={onExceptionChange}
            />
            <div className="input-group-text form-button ms-1">
                <img src={IconVariables} className="icon" alt="Variables" />
            </div>
        </div>
    )
}