import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, ErrorHandlingThrow, IErrorHandlingThrowValueField
} from '../../../../../lib/control'

import IconVariables from '../../../../../assets/icons/variables.png'

interface Props {
    control: Base
}

const Throw: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ErrorHandlingThrow,
        data = ctrl.data,
        [exception, setException] = useState(data.exception)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setException(data.exception)
    }

    const onValueChange = (which: IErrorHandlingThrowValueField, value: string) => {
        ctrl.UpdateValue(which, value)
        resetLayout()
    }

    return (
        <div className="input-group">
            <span className="input-group-text pe-1">Exception:</span>
            <input type="text" className="form-control"
                value={exception}
                onChange={e => onValueChange('exception', e.target.value)}
            />
            <div className="input-group-text form-button ms-1">
                <img src={IconVariables} className="icon" alt="Variables" />
            </div>
        </div>
    )
}
export default Throw