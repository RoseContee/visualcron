import React, { FC, ReactElement, useEffect, useState } from 'react'
import BlockArea from '../../components/block-area'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    getCopyingAction, getIsActionPasting, getSelectedParent
} from '../../../../../store/action'
import {
    Action, LoopsDoWhile,
    ActionService, PropertiesService
} from '../../../../../services'
import {
    IActionType,
    IBlockAreaIndex, IDialogProps
} from '../../../../../types'

import IconVariables from '../../../../../assets/icons/variables.png'


const DoWhile: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as LoopsDoWhile,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        selectedParent = useAppSelector(getSelectedParent),
        copyingAction = JSON.parse(JSON.stringify(useAppSelector(getCopyingAction))),
        isActionPasting = useAppSelector(getIsActionPasting),
        [bodyActivity, setBodyActivity] = useState(props.body),
        [leftOperand, setLeftOperand] = useState(props.leftOperand),
        [operatorType, setOperatorType] = useState(props.operatorType),
        [rightOperand, setRightOperand] = useState(props.rightOperand),
        [valueType, setValueType] = useState(props.valueType)

    useEffect(() => {
        if (isActionPasting && copyingAction && selectedParent && selectedParent.guid === act.guid) {
            ActionService.clearPastingAction()
            const where = selectedParent.where as IBlockAreaIndex
            onAddActivity(where, ActionService.newActionFromJSON(copyingAction))
        }
        // eslint-disable-next-line
    }, [isActionPasting])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setBodyActivity(props.body)
        setLeftOperand(props.leftOperand)
        setOperatorType(props.operatorType)
        setRightOperand(props.rightOperand)
        setValueType(props.valueType)
    }

    const onContextMenu = (where: IBlockAreaIndex) => {
        ActionService.selectParent({
            guid: action.guid,
            where: where
        })
    }

    const onAddActivity = (where: IBlockAreaIndex, activity: Action) => {
        act.AddActivity(where, activity)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <div className="py-2">
            <p className="mb-0">Body:</p>
            <BlockArea action={act}
                className="mb-2"
                placeholder="Drop Sequence Here"
                activity={bodyActivity}
                onAdd={onAddActivity}
                onContextMenu={onContextMenu}
            />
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
            <div className="input-group">
                <span className="input-group-text w-35">Type:</span>
                <Form property={PropertiesService.property(actionType, 'valueType')}
                    value={valueType}
                    onChange={(value: string) => onValueChange('valueType', value)}
                />
                <div className="input-group-text form-button ms-1 invisible" />
            </div>
        </div>
    )
}

export default DoWhile