import React, { useState } from 'react'
import BlockArea from '../../components/block-area'
import controls from '../../../../../lib/control-types'

import IconVariables from '../../../../../assets/images/icons/variables.png'

export default function App({ data }) {
    const [x, setX] = useState(data.x),
        [y, setY] = useState(data.y),
        [step, setStep] = useState(data.step),
        [bodyActivity, setBodyActivity] = useState(data.body)

    const onChange = (which, value) => {
        data.UpdateValue(which, value)
        if (which === 'x') setX(value)
        else if (which === 'y') setY(value)
        else if (which === 'step') setStep(value)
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
            <div className="row">
                <div className="col-6">
                    <div className="input-group mb-2">
                        <span className="input-group-text pe-1">For X:</span>
                        <input type="text" className="form-control for-control"
                            value={x} onChange={({ target: { value } }) => onChange('x', value)}
                        />
                        <div className="input-group-text ps-1">
                            <span className="button">
                                <img src={IconVariables} className="icon" alt="Variables" />
                            </span>
                        </div>
                    </div>
                </div>
                <div className="col-6">
                    <div className="input-group mb-2">
                        <span className="input-group-text pe-1">For Y:</span>
                        <input type="text" className="form-control for-control"
                            value={y} onChange={({ target: { value } }) => onChange('y', value)}
                        />
                        <div className="input-group-text ps-1">
                            <span className="button">
                                <img src={IconVariables} className="icon" alt="Variables" />
                            </span>
                        </div>
                    </div>
                </div>
                <div className="col-6">
                    <div className="input-group mb-2">
                        <span className="input-group-text pe-1">Step:</span>
                        <input type="text" className="form-control for-control"
                            value={step} onChange={({ target: { value } }) => onChange('step', value)}
                        />
                        <div className="input-group-text ps-1">
                            <span className="button">
                                <img src={IconVariables} className="icon" alt="Variables" />
                            </span>
                        </div>
                    </div>
                </div>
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