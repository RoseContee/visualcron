import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form, { ComboBox } from '../../../../../form'
import Activity from './case-activity'
import { useAppSelector } from '../../../../../../store'
import { getRendering } from '../../../../../../store/settings'
import {
    getCopyingAction, getIsActionPasting, getSelectedParent
} from '../../../../../../store/action'
import {
    Action, ConditionsSwitch,
    ActionService, PropertiesService
} from '../../../../../../services'
import {
    IActionType, IBlockAreaIndex, IDialogProps
} from '../../../../../../types'


const Switch: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ConditionsSwitch,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        selectedParent = useAppSelector(getSelectedParent),
        copyingAction = JSON.parse(JSON.stringify(useAppSelector(getCopyingAction))),
        isActionPasting = useAppSelector(getIsActionPasting),
        [value, setValue] = useState(props.value),
        [defaultActivity, setDefaultActivity] = useState(props.default),
        [cases, setCases] = useState(props.cases),
        [activeCase, setActiveCase] = useState(-1),
        [addNew, setAddNew] = useState(false),
        [focusAddNew, setFocusAddNew] = useState(false)

    useEffect(() => {
        if (isActionPasting && copyingAction && selectedParent && selectedParent.guid === act.guid) {
            ActionService.clearPastingAction()
            const which = selectedParent.which as number,
                where = selectedParent.where as IBlockAreaIndex
            onAddActivity(which, where, ActionService.newActionFromJSON(copyingAction))
        }
        // eslint-disable-next-line
    }, [isActionPasting])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setValue(props.value)
        setDefaultActivity(props.default)
        setCases(props.cases)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    const onAddNewCase = (value: string) => {
        if (value) {
            if (existsCaseValue(value, 0)) {
                setFocusAddNew(true)
                return
            }
            act.AddNewCase(value)
            setActiveCase(props.cases.length)
        }
        setAddNew(false)
    }

    const existsCaseValue = (value: string, index: number) => {
        let exist = false, i = 0
        while (i < cases.length
            && !(exist = cases[i].value === value && (!index || index - 1 !== i))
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
        ActionService.selectParent({
            guid: action.guid,
            which: which,
            where: where
        })
    }

    const onAddActivity = (which: number, where: IBlockAreaIndex, activity: Action) => {
        act.AddActivity(which, where, activity)
    }

    return (
        <>
            <div className="input-group mb-3">
                <span className="input-group-text me-1">Expression:</span>
                <Form className="form-control border-0 p-0"
                    placeholder="Enter a VB expression"
                    property={PropertiesService.property(actionType, 'value')}
                    value={value}
                    onChange={(value: string) => onValueChange('value', value)}
                />
            </div>
            <Activity action={act}
                active={activeCase === 0}
                activity={defaultActivity}
                onActivate={() => setActiveCase(0)}
                onAddActivity={(where: IBlockAreaIndex, activity: Action) => {
                    onAddActivity(0, where, activity)
                }}
                onContextMenu={(where: IBlockAreaIndex) => {
                    onContextMenu(0, where)
                }}
            />
            {
                cases.map((el, index) => (
                    <Activity key={index}
                        action={act}
                        value={el.value}
                        active={activeCase === index + 1}
                        activity={el.activity}
                        onActivate={() => {
                            setActiveCase(index + 1)
                        }}
                        onUpdateCaseValue={(value: string) => {
                            onUpdateCaseValue(index, value)
                        }}
                        onAddActivity={(where: IBlockAreaIndex, activity: Action) => {
                            onAddActivity(index + 1, where, activity)
                        }}
                        onContextMenu={(where: IBlockAreaIndex) => {
                            onContextMenu(index + 1, where)
                        }}
                        existsCaseValue={(value: string) => {
                            existsCaseValue(value, index + 1)
                        }}
                    />
                ))
            }
            {
                addNew ?
                <div className="d-flex align-items-center mt-1">
                    <label className="me-1">Case value</label>
                    <ComboBox className="w-50"
                        autoFocus={true} forceFocus={focusAddNew}
                        datalist={PropertiesService.CASES}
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