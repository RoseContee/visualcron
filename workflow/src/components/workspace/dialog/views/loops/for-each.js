import React, { useState } from 'react'
import BlockArea from '../../components/block-area'
import controls from '../../../../../lib/control-types'
import { fieldSeparators, lineBreaks } from '../../../../../lib/constants'

import IconVariables from '../../../../../assets/images/icons/variables.png'

export default function App({ data }) {
    const [x, setX] = useState(data.x),
        [column, setColumn] = useState(data.column),
        [fieldSeparator, setFieldSeparator] = useState(data.fieldSeparator),
        [textQualifier, setTextQualifier] = useState(data.textQualifier),
        [lineBreak, setLineBreak] = useState(data.lineBreak),
        [startRow, setStartRow] = useState(data.startRow),
        [bodyActivity, setBodyActivity] = useState(data.body)

    const onChange = (which, value) => {
        data.UpdateValue(which, value)
        if (which === 'x') setX(value)
        else if (which === 'column') setColumn(value)
        else if (which === 'fieldSeparator') setFieldSeparator(value)
        else if (which === 'textQualifier') setTextQualifier(value)
        else if (which === 'lineBreak') setLineBreak(value)
        else if (which === 'startRow') setStartRow(value)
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
                <span className="input-group-text pe-1">For each row x in:</span>
                <input type="text" className="form-control"
                    value={x} onChange={({ target: { value } }) => onChange('x', value)}
                />
                <div className="input-group-text ps-1">
                    <span className="button">
                        <img src={IconVariables} className="icon" alt="Variables" />
                    </span>
                </div>
                <div className="input-group-text px-2">Use column:</div>
                <input type="text" className="px-1"
                    value={column} onChange={({ target: { value } }) => onChange('column', value)}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text pe-1">Field separator:</span>
                <select className="form-control px-0"
                    value={fieldSeparator} onChange={({ target: { value } }) => onChange('fieldSeparator', value)}
                >
                    {
                        fieldSeparators.map((el, index) => (
                            <option key={index} value={el}>{ el }</option>
                        ))
                    }
                </select>
                <div className="input-group-text px-2">Text qualifier:</div>
                <input type="text" className="form-control"
                    value={textQualifier} onChange={({ target: { value } }) => onChange('textQualifier', value)}
                />
                <div className="input-group-text ps-1">
                    <span className="button">
                        <img src={IconVariables} className="icon" alt="Variables" />
                    </span>
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text pe-1">Line break:</span>
                <select className="form-control px-0"
                    value={lineBreak} onChange={({ target: { value } }) => onChange('lineBreak', value)}
                >
                    {
                        lineBreaks.map((el, index) => (
                            <option key={index} value={el}>{ el }</option>
                        ))
                    }
                </select>
                <div className="input-group-text px-2">Start row:</div>
                <input type="text" className="form-control"
                    value={startRow} onChange={({ target: { value } }) => onChange('startRow', value)}
                />
                <div className="input-group-text ps-1">
                    <span className="button">
                        <img src={IconVariables} className="icon" alt="Variables" />
                    </span>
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