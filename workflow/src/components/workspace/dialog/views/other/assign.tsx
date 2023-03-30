import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, OtherAssign, IOtherAssignValueField
} from '../../../../../lib/control'

import IconVariables from '../../../../../assets/icons/variables.png'

interface Props {
    control: Base
}

const Assign: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as OtherAssign,
        data = ctrl.data,
        [to, setTo] = useState(data.to),
        [expression, setExpression] = useState(data.expression)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setTo(data.to)
        setExpression(data.expression)
    }

    const onValueChange = (which: IOtherAssignValueField, value: string) => {
        ctrl.UpdateValue(which, value)
        resetLayout()
    }

    return (
        <div className="input-group">
            <input type="text" className="form-control"
                placeholder="To"
                value={to}
                onChange={e => onValueChange('to', e.target.value)}
            />
            <div className="input-group-text form-button ms-1">
                <img src={IconVariables} className="icon" alt="Variables" />
            </div>
            <span className="input-group-text mx-1">=</span>
            <input type="text" className="form-control"
                placeholder="Enter a VB expression"
                value={expression}
                onChange={e => onValueChange('expression', e.target.value)}
            />
            <div className="input-group-text form-button ms-1">
                <img src={IconVariables} className="icon" alt="Variables" />
            </div>
        </div>
    )
}
export default Assign