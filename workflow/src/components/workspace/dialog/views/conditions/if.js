import React, { useEffect, useState } from 'react'
import Dialog from '../../index'
import DropActivity from '../../components/drop-activity'
import controls from '../../../../../lib/control-types'
import { operators, types } from '../../../../../lib/constants'

import IconVariables from '../../../../../assets/images/icons/variables.png'

export default function App({ data, onResize }) {
    const [leftOp, setLeftOp] = useState(data.leftOp || 'Value 1'),
        [operator, setOperator] = useState(data.operator || operators[0]),
        [rightOp, setRightOp] = useState(data.rightOp || 'Value 2'),
        [type, setType] = useState(data.type || 'String'),
        [thenActivity, setThenActivity] = useState(data.then),
        [elseActivity, setElseActivity] = useState(data.else)

    useEffect(() => {
        if (!thenActivity && !elseActivity) {
            onResize(data.width)
        }
    }, [thenActivity, elseActivity])
    
    const onChange = (which, value) => {
        data.updateValue(which, value)
        if (which === 'leftOp') setLeftOp(value)
        else if (which === 'operator') setOperator(value)
        else if (which === 'rightOp') setRightOp(value)
        else if (which === 'type') setType(value)
    }

    const onAdd = (which, where, type) => {
        const control = new controls[type]
        let activity = control
        if (data[which]) {
            activity = new controls['Sequence']()
            if (!where) {
                activity.AddActivity(0, control)
                activity.AddActivity(1, data[which])
            } else {
                activity.AddActivity(0, data[which])
                activity.AddActivity(1, control)
            }
        }
        data.AddActivity(which, activity)
        if (which === 'then') setThenActivity(data.then)
        else setElseActivity(data.else)
    }

    const onThenResize = w => {
        onResize(w)
    }

    const onElseResize = w => {
        onResize(w)
    }

    return (
        <div className="py-2">
            <div className="input-group mb-2">
                <span className="input-group-text pe-1">Left operand:</span>
                <input type="text" className="form-control"
                    value={leftOp} onChange={({ target: { value }}) => onChange('leftOp', value)}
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
                    value={operator} onChange={({ target: { value }}) => onChange('operator', value)}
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
                    value={rightOp} onChange={({ target: { value }}) => onChange('rightOp', value)}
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
                    value={type} onChange={({ target: { value }}) => onChange('type', value)}
                >
                    {
                        types.map((el, index) => (
                            <option key={index} value={el}>{ el }</option>
                        ))
                    }
                </select>
            </div>
            <div className="row">
                <div className="col">
                    <p className="text-center m-0">Then:</p>
                    <div className="activity-frame">
                        {
                            thenActivity ?
                            <div>
                                <DropActivity className="py-1" bar={true}
                                    onAdd={type => onAdd('then', 0, type)}
                                />
                                <Dialog data={thenActivity} onResize={onThenResize} />
                                <DropActivity className="py-1" bar={true}
                                    onAdd={type => onAdd('then', 1, type)}
                                />
                            </div>
                            :
                            <DropActivity className="d-flex align-items-center h-100 py-3"
                                hover={false} label={true}
                                onAdd={type => onAdd('then', 0, type)}
                            />
                        }
                    </div>
                </div>
                <div className="col">
                    <p className="text-center m-0">Else:</p>
                    <div className="activity-frame">
                        {
                            elseActivity ?
                            <div>
                                <DropActivity className="py-1" bar={true}
                                    onAdd={type => onAdd('else', 0, type)}
                                />
                                <Dialog data={elseActivity} onResize={onElseResize} />
                                <DropActivity className="py-1" bar={true}
                                    onAdd={type => onAdd('else', 1, type)}
                                />
                            </div>
                            :
                            <DropActivity className="d-flex align-items-center h-100 py-3"
                                hover={false} label={true}
                                onAdd={type => onAdd('else', 0, type)}
                            />
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}