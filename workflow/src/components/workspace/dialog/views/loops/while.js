import React, { useState } from 'react'
import Select from '../../components/select'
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
                <span className="input-group-text me-1">Left operand:</span>
                <input type="text" className="form-control"
                    value={leftOp} onChange={e => onChange('leftOp', e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text me-1">Operator:</span>
                <Select className="form-control border-0 p-0"
                    options={operators}
                    value={operator} onChange={value => onChange('operator', value)}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text me-1">Right operand:</span>
                <input type="text" className="form-control"
                    value={rightOp} onChange={e => onChange('rightOp', e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text pe-1">Type:</span>
                <Select className="form-control border-0 p-0"
                    options={types}
                    value={type} onChange={value => onChange('type', value)}
                />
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