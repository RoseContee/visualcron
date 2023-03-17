import React, { useState } from 'react'

import IconVariables from '../../../../../assets/images/icons/variables.png'

export default function App({ data }) {
    const [to, setTo] = useState(data.to),
        [expression, setExpression] = useState(data.expression)

    const onChange = (which, value) => {
        data.UpdateValue(which, value)
        if (which === 'to') setTo(value)
        else if (which === 'expression') setExpression(value)
    }

    return (
        <>
            <div className="input-group">
                <input type="text" className="form-control"
                    placeholder="To"
                    value={to} onChange={e => onChange('to', e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
                <span className="input-group-text mx-1">=</span>
                <input type="text" className="form-control"
                    placeholder="Enter a VB expression"
                    value={expression} onChange={e => onChange('expression', e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}