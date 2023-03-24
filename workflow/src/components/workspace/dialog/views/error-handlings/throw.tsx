import React, { FC, ReactElement, useEffect, useState } from 'react'
import { BaseClass } from '../../../../../lib/control'

import IconVariables from '../../../../../assets/images/icons/variables.png'

interface Props {
    control: BaseClass
}

const Throw: FC<Props> = ({ control }: Props): ReactElement => {
    const data = control.data,
        [exception, setException] = useState(data.exception)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setException(data.exception)
    }

    const onExceptionChange = (value: string) => {
        control.UpdateValue('exception', value)
        resetLayout()
    }

    return (
        <div className="input-group">
            <span className="input-group-text pe-1">Exception:</span>
            <input type="text" className="form-control"
                value={exception}
                onChange={e => onExceptionChange(e.target.value)}
            />
            <div className="input-group-text form-button ms-1">
                <img src={IconVariables} className="icon" alt="Variables" />
            </div>
        </div>
    )
}
export default Throw