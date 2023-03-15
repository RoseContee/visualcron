import React, { useState } from 'react'
import BlockArea from '../../components/block-area'
import controls from '../../../../../lib/control-types'
import { operators, types } from '../../../../../lib/constants'

import IconVariables from '../../../../../assets/images/icons/variables.png'

export default function App({ data }) {
    const [leftOp, setLeftOp] = useState(data.leftOp),
        [operator, setOperator] = useState(data.operator),
        [rightOp, setRightOp] = useState(data.rightOp),
        [type, setType] = useState(data.type),
        [bodyActivity, setBodyActivity] = useState(data.body)

    const onChange = (which, value) => {
        data.UpdateValue(which, value)
        if (which === 'leftOp') setLeftOp(value)
        else if (which === 'operator') setOperator(value)
        else if (which === 'rightOp') setRightOp(value)
        else if (which === 'type') setType(value)
    }

    const onAddActivity = (where, type) => {
        const control = new controls[type](),
            activity = data.body
        let newActivity = control
        if (activity) {
            newActivity = new controls['Sequence']()
            if (!where) {
                newActivity.AddActivity(0, control)
                newActivity.AddActivity(1, activity)
            } else {
                newActivity.AddActivity(0, activity)
                newActivity.AddActivity(1, control)
            }
        }
        data.AddActivity(newActivity)
        setBodyActivity(data.body)
    }

    return (
        <div className="py-2">
            <div className="input-group mb-2">
                <span className="input-group-text pe-1">Left operand:</span>
                <input type="text" className="form-control"
                    value={leftOp} onChange={({ target: { value } }) => onChange('leftOp', value)}
                />
                <div className="input-group-text ps-1">
                    <span className="button">
                        <img src={IconVariables} className="icon" alt="Variables" />
                    </span>
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text pe-1">Operator:</span>
                <select className="form-control"
                    value={operator} onChange={({ target: { value } }) => onChange('operator', value)}
                >
                    {
                        operators.map((el, index) => (
                            <option key={index} value={el}>{ el }</option>
                        ))
                    }
                </select>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text pe-1">Right operand:</span>
                <input type="text" className="form-control"
                    value={rightOp} onChange={({ target: { value } }) => onChange('rightOp', value)}
                />
                <div className="input-group-text ps-1">
                    <span className="button">
                        <img src={IconVariables} className="icon" alt="Variables" />
                    </span>
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text pe-1">Type:</span>
                <select className="form-control"
                    value={type} onChange={({ target: { value } }) => onChange('type', value)}
                >
                    {
                        types.map((el, index) => (
                            <option key={index} value={el}>{ el }</option>
                        ))
                    }
                </select>
            </div>
            <p className="mb-2">Body:</p>
            <div className="activity-frame">
                <BlockArea placeholder="Drop Sequence Here"
                    activity={bodyActivity} onAdd={onAddActivity}
                />
            </div>
        </div>
    )
}