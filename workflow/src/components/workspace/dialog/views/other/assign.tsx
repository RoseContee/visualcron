import React, { FC, ReactElement, useEffect, useState } from 'react'
import { BaseClass } from '../../../../../lib/control'

import IconVariables from '../../../../../assets/images/icons/variables.png'

interface Props {
    control: BaseClass
}

const Assign: FC<Props> = ({ control }: Props): ReactElement => {
    const data = control.data,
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

    const onValueChange = (which: string, value: string) => {
        control.UpdateValue(which, value)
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