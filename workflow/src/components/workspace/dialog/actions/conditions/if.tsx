import React, { FC, ReactElement, useEffect, useState } from 'react'
import BlockArea from '../../components/block-area'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    getCopyingAction, getIsActionPasting, getSelectedParent
} from '../../../../../store/action'
import {
    Action, ConditionsIf,
    ActionService, PropertiesService
} from '../../../../../services'
import {
    IConditionsIfBodyField, IActionType,
    IBlockAreaIndex, IDialogProps
} from '../../../../../types'

import IconVariables from '../../../../../assets/icons/variables.png'


const If: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ConditionsIf,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        selectedParent = useAppSelector(getSelectedParent),
        copyingAction = JSON.parse(JSON.stringify(useAppSelector(getCopyingAction))),
        isActionPasting = useAppSelector(getIsActionPasting),
        [leftOperand, setLeftOperand] = useState(props.leftOperand),
        [operatorType, setOperatorType] = useState(props.operatorType),
        [rightOperand, setRightOperand] = useState(props.rightOperand),
        [valueType, setValueType] = useState(props.valueType),
        [thenActivity, setThenActivity] = useState(props.then),
        [elseActivity, setElseActivity] = useState(props.else),
        [hasChild, setHasChild] = useState(props.then || props.else)

    useEffect(() => {
        if (isActionPasting && copyingAction && selectedParent && selectedParent.guid === act.guid) {
            ActionService.clearPastingAction()
            const which = selectedParent.which as IConditionsIfBodyField,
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
        setLeftOperand(props.leftOperand)
        setOperatorType(props.operatorType)
        setRightOperand(props.rightOperand)
        setValueType(props.valueType)
        setThenActivity(props.then)
        setElseActivity(props.else)
        setHasChild(props.then || props.else)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    const onContextMenu = (which: IConditionsIfBodyField, where: IBlockAreaIndex) => {
        ActionService.selectParent({
            guid: action.guid,
            which: which,
            where: where
        })
    }

    const onAddActivity = (which: IConditionsIfBodyField, where: IBlockAreaIndex, activity: Action) => {
        act.AddActivity(which, where, activity)
    }

    return (
        <div className="py-2">
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Left operand:</span>
                <Form property={PropertiesService.property(actionType, 'leftOperand')}
                    value={leftOperand}
                    onChange={(value: string) => onValueChange('leftOperand', value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Operator:</span>
                <Form property={PropertiesService.property(actionType, 'operatorType')}
                    value={operatorType}
                    onChange={(value: string) => onValueChange('operatorType', value)}
                />
                <div className="input-group-text form-button ms-1 invisible" />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Right operand:</span>
                <Form property={PropertiesService.property(actionType, 'rightOperand')}
                    value={rightOperand}
                    onChange={(value: string) => onValueChange('rightOperand', value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Type:</span>
                <Form property={PropertiesService.property(actionType, 'valueType')}
                    value={valueType}
                    onChange={(value: string) => onValueChange('valueType', value)}
                />
                <div className="input-group-text form-button ms-1 invisible" />
            </div>
            <div className={hasChild ? 'd-flex' : 'row'}>
                <div className={hasChild ? 'me-2' : 'col'}>
                    <p className="text-center m-0">Then:</p>
                    <BlockArea action={act}
                        activity={thenActivity}
                        onAdd={(where: IBlockAreaIndex, activity: Action) => {
                            onAddActivity('then', where, activity)
                        }}
                        onContextMenu={(where: IBlockAreaIndex) => {
                            onContextMenu('then', where)
                        }}
                    />
                </div>
                <div className={hasChild ? '' : 'col'}>
                    <p className="text-center m-0">Else:</p>
                    <BlockArea action={act}
                        activity={elseActivity}
                        onAdd={(where: IBlockAreaIndex, activity: Action) => {
                            onAddActivity('else', where, activity)
                        }}
                        onContextMenu={(where: IBlockAreaIndex) => {
                            onContextMenu('else', where)
                        }}
                    />
                </div>
            </div>
        </div>
    )
}

export default If