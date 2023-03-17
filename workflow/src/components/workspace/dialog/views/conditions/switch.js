import React, { useState } from 'react'
import ComboBox from '../../components/combo-box'
import Activity from './switch-case-activity'
import controls from '../../../../../lib/control-types'
import { cases as caseValues } from '../../../../../lib/constants'

export default function App({ data }) {
    const [expression, setExpression] = useState(data.expression),
        [defaultActivity, setDefaultActivity] = useState(data.default),
        [cases, setCases] = useState(data.cases),
        [active, setActive] = useState(-1),
        [addNew, setAddNew] = useState(false)

    const onExpressionChange = value => {
        data.UpdateExpression(value)
        setExpression(value)
    }

    const onValueChange = value => {
        if (value) {
            if (existsCaseValue(value)) return
            data.AddNewCase(value)
            setCases(Array.from(data.cases))
            setActive(data.cases.length)
        }
        setAddNew(false)
    }

    const existsCaseValue = (value, index) => {
        let exist = false
        for (let i = 0; i < data.cases.length; i++) {
            if (data.cases[i].value === value && (!index || index - 1 !== i)) {
                exist = true
                break
            }
        }
        if (exist) {
            alert(`A switch case with the key '${value}' already exists. Choose a different key.`)
        }
        return exist
    }

    const onUpdateValue = (index, value) => {
        data.UpdateCaseValue(index, value)
        setCases(Array.from(data.cases))
    }

    const onAddActivity = (which, where, type) => {
        const control = new controls[type](),
            activity = !which ? data.default
                        : data.cases[which - 1].activity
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
        data.AddActivity(which, newActivity)
        if (!which) setDefaultActivity(data.default)
        else setCases(Array.from(data.cases))
    }

    return (
        <>
            <div className="input-group mb-3">
                <span className="input-group-text pe-1">Expression</span>
                <input type="text" className="form-control" placeholder="Enter a VB expression"
                    value={expression} onChange={({ target: { value } }) => onExpressionChange(value)}
                />
            </div>
            <Activity active={active === 0}
                activity={defaultActivity}
                onActivate={() => setActive(0)}
                onAddActivity={(where, type) => onAddActivity(0, where, type)}
            />
            {
                cases.map((el, index) => (
                    <Activity key={index}
                        value={el.value} active={active === index + 1}
                        activity={el.activity}
                        onActivate={() => setActive(index + 1)}
                        onUpdateValue={value => onUpdateValue(index, value)}
                        onAddActivity={(where, type) => onAddActivity(index + 1, where, type)}
                        existsCaseValue={value => existsCaseValue(value, index + 1)}
                    />
                ))
            }
            {
                !addNew ?
                <div className="text-holder"
                    onClick={() => setAddNew(true)}
                >
                    Add new case
                </div>
                :
                <div className="d-flex align-items-center">
                    <label className="me-1">Case value</label>
                    <ComboBox className="mt-1"
                        autoFocus={true} datalist={caseValues}
                        onChange={onValueChange}
                    />
                </div>
            }
        </>
    )
}