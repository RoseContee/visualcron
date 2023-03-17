import React, { useState } from 'react'
import ComboBox from '../../components/combo-box'
import Activity from './switch-case-activity'
import controls from '../../../../../lib/control-types'
import { cases as caseValues } from '../../../../../lib/constants'

import IconVariables from '../../../../../assets/images/icons/variables.png'

export default function App({ data }) {
    const [expression, setExpression] = useState(data.expression),
        [defaultActivity, setDefaultActivity] = useState(data.default),
        [cases, setCases] = useState(data.cases),
        [activeCase, setActiveCase] = useState(-1),
        [addNew, setAddNew] = useState(false),
        [focusAddNew, setFocusAddNew] = useState(false)

    const onExpressionChange = value => {
        data.UpdateExpression(value)
        setExpression(value)
    }

    const onAddNewCase = value => {
        if (value) {
            if (existsCaseValue(value)) return setFocusAddNew(true)
            data.AddNewCase(value)
            setCases(Array.from(data.cases))
            setActiveCase(data.cases.length)
        }
        setAddNew(false)
    }

    const existsCaseValue = (value, index) => {
        let exist = false, i = 0
        while (i < data.cases.length
            && !(exist = data.cases[i].value === value && (!index || index - 1 !== i))
        ) i++
        if (exist) {
            if (value === '(empty)') value = ''
            alert(`A switch case with the key '${value}' already exists. Choose a different key.`)
        }
        return exist
    }

    const onUpdateCaseValue = (index, value) => {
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
                    value={expression} onChange={e => onExpressionChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <Activity active={activeCase === 0}
                activity={defaultActivity}
                onActivate={() => setActiveCase(0)}
                onAddActivity={(where, type) => onAddActivity(0, where, type)}
            />
            {
                cases.map((el, index) => (
                    <Activity key={index}
                        value={el.value} active={activeCase === index + 1}
                        activity={el.activity}
                        onActivate={() => setActiveCase(index + 1)}
                        onUpdateCaseValue={value => onUpdateCaseValue(index, value)}
                        onAddActivity={(where, type) => onAddActivity(index + 1, where, type)}
                        existsCaseValue={value => existsCaseValue(value, index + 1)}
                    />
                ))
            }
            {
                addNew ?
                <div className="d-flex align-items-center mt-1">
                    <label className="me-1">Case value</label>
                    <ComboBox autoFocus={true} forceFocus={focusAddNew}
                        datalist={caseValues}
                        onChange={onAddNewCase}
                        onForceFocused={() => setFocusAddNew(false)}
                    />
                </div>
                :
                <div className="text-holder"
                    onClick={() => setAddNew(true)}
                >
                    Add new case
                </div>
            }
        </>
    )
}