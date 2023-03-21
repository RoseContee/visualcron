import React, { useState } from 'react'
import Select from '../../components/select'
import BlockArea from '../../components/block-area'
import { operators, types } from '../../../../../lib/constants'

import IconVariables from '../../../../../assets/images/icons/variables.png'

export default function App({ data }) {
    const [bodyActivity, setBodyActivity] = useState(data.body),
        [leftOp, setLeftOp] = useState(data.leftOp),
        [operator, setOperator] = useState(data.operator),
        [rightOp, setRightOp] = useState(data.rightOp),
        [type, setType] = useState(data.type)

    const onAddActivity = (where, control) => {
        data.AddActivity(where, control)
        setBodyActivity(data.body)
    }

    const onChange = (which, value) => {
        data.UpdateValue(which, value)
        if (which === 'leftOp') setLeftOp(value)
        else if (which === 'operator') setOperator(value)
        else if (which === 'rightOp') setRightOp(value)
        else if (which === 'type') setType(value)
    }

    return (
        <div className="py-2">
            <p className="mb-0">Body:</p>
            <BlockArea className="mb-2" placeholder="Drop Sequence Here"
                activity={bodyActivity} onAdd={onAddActivity}
            />
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Left operand:</span>
                <input type="text" className="form-control"
                    value={leftOp} onChange={e => onChange('leftOp', e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Operator:</span>
                <Select className="form-control border-0 p-0"
                    options={operators}
                    value={operator} onChange={value => onChange('operator', value)}
                />
                <div className="input-group-text form-button ms-1 invisible" />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Right operand:</span>
                <input type="text" className="form-control"
                    value={rightOp} onChange={e => onChange('rightOp', e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-35">Type:</span>
                <Select className="form-control border-0 p-0"
                    options={types}
                    value={type} onChange={value => onChange('type', value)}
                />
                <div className="input-group-text form-button ms-1 invisible" />
            </div>
        </div>
    )
}