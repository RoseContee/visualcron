import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    OtherAssign,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const Assign: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as OtherAssign,
        data = act.data,
        [to, setTo] = useState(data.to),
        [value, setValue] = useState(data.value)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setTo(data.to)
        setValue(data.value)
    }

    const onToChange = (value: string) => {
        data.to = value
        resetLayout()
    }

    const onValueChange = (value: string) => {
        data.value = value
        resetLayout()
    }

    return (
        <div className="input-group">
            <input type="text" className="form-control"
                placeholder="To"
                value={to}
                onChange={e => onToChange(e.target.value)}
            />
            <div className="input-group-text form-button ms-1">
                <img src={IconVariables} className="icon" alt="Variables" />
            </div>
            <span className="input-group-text mx-1">=</span>
            <input type="text" className="form-control"
                placeholder="Enter a VB expression"
                value={value}
                onChange={e => onValueChange(e.target.value)}
            />
            <div className="input-group-text form-button ms-1">
                <img src={IconVariables} className="icon" alt="Variables" />
            </div>
        </div>
    )
}

export default Assign