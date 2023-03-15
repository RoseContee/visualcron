import React, { useState } from 'react'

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
                <input type="text" className="form-control assign-control px-1"
                    placeholder="To"
                    value={to} onChange={({ target: { value } }) => onChange('to', value)}
                />
                <span className="input-group-text px-1">=</span>
                <input type="text" className="form-control assign-control px-1"
                    placeholder="Enter a VB expression"
                    value={expression} onChange={({ target: { value } }) => onChange('expression', value)}
                />
            </div>
        </>
    )
}