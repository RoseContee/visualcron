import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form, { ComboBox } from '../../../../../form'
import Activity from './case-activity'
import {
    Base, ConditionsSwitch,
    IDialogProps, IBlockAreaIndex
} from '../../../../../../lib/actions'
import store, {
    selectParent, pastingAction
} from '../../../../../../store'
import { CASES } from '../../../../../../lib/constants'
import { newActionFromJSON } from '../../../../../../lib/utils'


const Switch: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ConditionsSwitch,
        props = act.props,
        [value, setValue] = useState(props.value),
        [defaultActivity, setDefaultActivity] = useState(props.default),
        [cases, setCases] = useState(props.cases),
        [activeCase, setActiveCase] = useState(-1),
        [addNew, setAddNew] = useState(false),
        [focusAddNew, setFocusAddNew] = useState(false),
        [rendering, setRendering] = useState(0)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setRendering(store.getState().actions.rendering)
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedParent = store.getState().actions.selectedParent,
                copyingAction = JSON.parse(JSON.stringify(store.getState().actions.copyingAction))
            if (store.getState().actions.pastingAction
                && selectedParent
                && selectedParent.guid === action.guid
                && copyingAction
            ) {
                pastingAction(false)
                const which = selectedParent.which as number,
                    where = selectedParent.where as IBlockAreaIndex
                onAddActivity(which, where, newActionFromJSON(copyingAction))
            }
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [action])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setValue(props.value)
        setDefaultActivity(props.default)
        setCases(props.cases)
    }

    const onValueChange = (value: string) => {
        props.value = value
        act.ForceRendering()
    }

    const onAddNewCase = (value: string) => {
        if (value) {
            if (existsCaseValue(value, 0)) {
                setFocusAddNew(true)
                return
            }
            act.AddNewCase(value)
            act.ForceRendering()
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

    const onContextMenu = (which: number, where: IBlockAreaIndex) => {
        selectParent({
            guid: action.guid,
            which: which,
            where: where
        })
    }

    const onAddActivity = (which: number, where: IBlockAreaIndex, activity: Base) => {
        act.AddActivity(which, where, activity)
        act.ForceRendering()
    }

    return (
        <>
            <div className="input-group mb-3">
                <span className="input-group-text me-1">Expression:</span>
                <Form className="form-control border-0 p-0"
                    placeholder="Enter a VB expression"
                    property={properties.value}
                    value={value}
                    onChange={onValueChange}
                />
            </div>
            <Activity action={act}
                active={activeCase === 0}
                activity={defaultActivity}
                onActivate={() => setActiveCase(0)}
                onAddActivity={(where: IBlockAreaIndex, activity: Base) => {
                    onAddActivity(0, where, activity)
                }}
                onContextMenu={(where: IBlockAreaIndex) => {
                    onContextMenu(0, where)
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
                        onContextMenu={(where: IBlockAreaIndex) => {
                            onContextMenu(index + 1, where)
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