import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form, { ComboBox } from '../../../../../form'
import Activity from './case-activity'
import {
    Base, ConditionsSwitch,
    IDialogProps, IBlockAreaIndex
} from '../../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../../store'
import { CASES } from '../../../../../../lib/constants'


const Switch: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ConditionsSwitch,
        props = act.props,
        [expression, setExpression] = useState(props.expression),
        [defaultActivity, setDefaultActivity] = useState(props.default),
        [cases, setCases] = useState(props.cases),
        [activeCase, setActiveCase] = useState(-1),
        [addNew, setAddNew] = useState(false),
        [focusAddNew, setFocusAddNew] = useState(false)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['expression'].includes(updating.which)
                && action.index === selectedAction
            ) {
                resetLayout()
                updatingProperty(null)
            }
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])
    
    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [
        props, props.expression,
        props.default, props.cases
    ])

    const resetLayout = () => {
        setExpression(props.expression)
        setDefaultActivity(props.default)
        setCases(props.cases)
    }

    const onExpressionChange = (value: string) => {
        props.expression = value
        resetLayout()
    }

    const onAddNewCase = (value: string) => {
        if (value) {
            if (existsCaseValue(value, 0)) {
                setFocusAddNew(true)
                return
            }
            act.AddNewCase(value)
            resetLayout()
            setActiveCase(props.cases.length)
        }
        setAddNew(false)
    }

    const existsCaseValue = (value: string, index: number) => {
        let exist = false, i = 0
        while (i < props.cases.length
            && !(exist = props.cases[i].value === value && (!index || index - 1 !== i))
        ) i++
        if (exist) {
            if (value === '(empty)') value = ''
            alert(`A switch case with the key '${value}' already exists. Choose a different key.`)
        }
        return exist
    }

    const onUpdateCaseValue = (index: number, value: string) => {
        act.UpdateCaseValue(index, value)
    }

    const onAddActivity = (which: number, where: IBlockAreaIndex, activity: Base) => {
        act.AddActivity(which, where, activity)
    }

    return (
        <>
            <div className="input-group mb-3">
                <span className="input-group-text me-1">Expression:</span>
                <Form className="form-control border-0 p-0"
                    placeholder="Enter a VB expression"
                    property={properties.expression}
                    value={expression}
                    onChange={onExpressionChange}
                />
            </div>
            <Activity action={act}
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
                        action={act}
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
                    <ComboBox className="w-50"
                        autoFocus={true} forceFocus={focusAddNew}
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