import React, { useEffect, useState } from 'react'
import ComboBox from '../../components/combo-box'
import Activity from './switch-case-activity'
import { cases as caseValues } from '../../../../../lib/constants'

import IconVariables from '../../../../../assets/images/icons/variables.png'

export default function App({ control }) {
    const data = control.data,
        [expression, setExpression] = useState(data.expression),
        [defaultActivity, setDefaultActivity] = useState(data.default),
        [cases, setCases] = useState(data.cases),
        [activeCase, setActiveCase] = useState(-1),
        [addNew, setAddNew] = useState(false),
        [focusAddNew, setFocusAddNew] = useState(false)
    
    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data, data.default, data.cases])

    const resetLayout = () => {
        setExpression(data.expression)
        setDefaultActivity(data.default)
        setCases(data.cases)
    }

    const onExpressionChange = value => {
        control.UpdateExpression(value)
        resetLayout()
    }

    const onAddNewCase = value => {
        if (value) {
            if (existsCaseValue(value)) return setFocusAddNew(true)
            control.AddNewCase(value)
            resetLayout()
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
        control.UpdateCaseValue(index, value)
    }

    const onAddActivity = (which, where, activity) => {
        control.AddActivity(which, where, activity)
    }

    return (
        <>
            <div className="input-group mb-3">
                <span className="input-group-text pe-1">Expression:</span>
                <input type="text" className="form-control" placeholder="Enter a VB expression"
                    value={expression} onChange={e => onExpressionChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <Activity control={control}
                active={activeCase === 0}
                activity={defaultActivity}
                onActivate={() => setActiveCase(0)}
                onAddActivity={(where, activity) => onAddActivity(0, where, activity)}
            />
            {
                cases.map((el, index) => (
                    <Activity key={index}
                        control={control}
                        value={el.value}
                        active={activeCase === index + 1}
                        activity={el.activity}
                        onActivate={() => setActiveCase(index + 1)}
                        onUpdateCaseValue={value => onUpdateCaseValue(index, value)}
                        onAddActivity={(where, activity) => onAddActivity(index + 1, where, activity)}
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
                <div className="text-link"
                    onClick={() => setAddNew(true)}
                >
                    Add New Case
                </div>
            }
        </>
    )
}