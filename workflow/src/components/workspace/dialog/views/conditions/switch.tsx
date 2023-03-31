import React, { FC, ReactElement, useEffect, useState } from 'react'
import ComboBox from '../../components/combo-box'
import Activity from './switch-case-activity'
import {
    Base, ConditionsSwitch,
    IBlockAreaIndex
} from '../../../../../lib/control'
import { CASES } from '../../../../../lib/constants'

import IconVariables from '../../../../../assets/icons/variables.png'

interface Props {
    control: Base
}

const Switch: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ConditionsSwitch,
        data = ctrl.data,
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

    const onExpressionChange = (value: string) => {
        data.expression = value
        resetLayout()
    }

    const onAddNewCase = (value: string) => {
        if (value) {
            if (existsCaseValue(value, 0)) {
                setFocusAddNew(true)
                return
            }
            ctrl.AddNewCase(value)
            resetLayout()
            setActiveCase(data.cases.length)
        }
        setAddNew(false)
    }

    const existsCaseValue = (value: string, index: number) => {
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

    const onUpdateCaseValue = (index: number, value: string) => {
        ctrl.UpdateCaseValue(index, value)
    }

    const onAddActivity = (which: number, where: IBlockAreaIndex, activity: Base) => {
        ctrl.AddActivity(which, where, activity)
    }

    return (
        <>
            <div className="input-group mb-3">
                <span className="input-group-text me-1">Expression:</span>
                <input type="text" className="form-control" placeholder="Enter a VB expression"
                    value={expression}
                    onChange={e => onExpressionChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <Activity control={ctrl}
                active={activeCase === 0}
                activity={defaultActivity}
                onActivate={() => setActiveCase(0)}
                onAddActivity={(where: IBlockAreaIndex, activity: Base) => {
                    onAddActivity(0, where, activity)
                }}
            />
            {
                cases.map((el: {value: string, activity: Base | null}, index: number) => (
                    <Activity key={index}
                        control={ctrl}
                        value={el.value}
                        active={activeCase === index + 1}
                        activity={el.activity}
                        onActivate={() => setActiveCase(index + 1)}
                        onUpdateCaseValue={(value: string) => onUpdateCaseValue(index, value)}
                        onAddActivity={(where: IBlockAreaIndex, activity: Base) => {
                            onAddActivity(index + 1, where, activity)
                        }}
                        existsCaseValue={(value: string) => existsCaseValue(value, index + 1)}
                    />
                ))
            }
            {
                addNew ?
                <div className="d-flex align-items-center mt-1">
                    <label className="me-1">Case value</label>
                    <ComboBox autoFocus={true} forceFocus={focusAddNew}
                        datalist={CASES}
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
export default Switch