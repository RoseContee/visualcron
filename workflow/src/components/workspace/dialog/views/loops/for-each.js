import React, { useState } from 'react'
import Select from '../../components/select'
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
                <span className="input-group-text me-1">For each row x in:</span>
                <input type="text" className="form-control"
                    value={x} onChange={e => onChange('x', e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
                <div className="input-group-text mx-2">Use column:</div>
                <input type="text" className="form-control"
                    value={column} onChange={e => onChange('column', e.target.value)}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text me-1">Field separator:</span>
                <Select className="form-control border-0 p-0"
                    options={fieldSeparators}
                    value={fieldSeparator} onChange={value => onChange('fieldSeparator', value)}
                />
                <div className="input-group-text mx-2">Text qualifier:</div>
                <input type="text" className="form-control"
                    value={textQualifier} onChange={e => onChange('textQualifier', e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text pe-1">Line break:</span>
                <Select className="form-control border-0 p-0"
                    options={lineBreaks}
                    value={lineBreak} onChange={value => onChange('lineBreak', value)}
                />
                <div className="input-group-text mx-2">Start row:</div>
                <input type="text" className="form-control"
                    value={startRow} onChange={e => onChange('startRow', e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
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