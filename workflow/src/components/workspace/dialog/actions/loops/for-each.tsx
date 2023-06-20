import React, { FC, ReactElement, useEffect, useState } from 'react'
import BlockArea from '../../components/block-area'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    getCopyingAction, getIsActionPasting, getSelectedParent
} from '../../../../../store/action'
import {
    Action, LoopsForEach,
    ActionService, PropertiesService
} from '../../../../../services'
import {
    IActionType,
    IBlockAreaIndex, IDialogProps
} from '../../../../../types'

import IconVariables from '../../../../../assets/icons/variables.png'


const ForEach: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as LoopsForEach,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        selectedParent = useAppSelector(getSelectedParent),
        copyingAction = JSON.parse(JSON.stringify(useAppSelector(getCopyingAction))),
        isActionPasting = useAppSelector(getIsActionPasting),
        [values, setValues] = useState(props.values),
        [column, setColumn] = useState(props.column),
        [fieldSeparator, setFieldSeparator] = useState(props.fieldSeparator),
        [textQualifier, setTextQualifier] = useState(props.textQualifier),
        [lineBreak, setLineBreak] = useState(props.lineBreak),
        [startRow, setStartRow] = useState(props.startRow),
        [bodyActivity, setBodyActivity] = useState(props.body)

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
        setValues(props.values)
        setColumn(props.column)
        setFieldSeparator(props.fieldSeparator)
        setTextQualifier(props.textQualifier)
        setLineBreak(props.lineBreak)
        setStartRow(props.startRow)
        setBodyActivity(props.body)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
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
    
    return (
        <div className="py-2">
            <div className="row">
                <div className="col-6">
                    <div className="input-group mb-2">
                        <span className="input-group-text w-40">For each row x in:</span>
                        <Form property={PropertiesService.property(actionType, 'values')}
                            value={values}
                            onChange={(value: string) => onValueChange('values', value)}
                        />
                        <div className="input-group-text form-button ms-1">
                            <img src={IconVariables} className="icon" alt="Variables" />
                        </div>
                    </div>
                </div>
                <div className="col-6">
                    <div className="input-group mb-2">
                        <div className="input-group-text w-40">Use column:</div>
                        <Form property={PropertiesService.property(actionType, 'column')}
                            value={column}
                            onChange={(value: string) => onValueChange('column', value)}
                        />
                        <div className="input-group-text form-button ms-1 invisible" />
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-6">
                    <div className="input-group mb-2">
                        <span className="input-group-text w-40">Field separator:</span>
                        <Form property={PropertiesService.property(actionType, 'fieldSeparator')}
                            value={fieldSeparator}
                            onChange={(value: string) => onValueChange('fieldSeparator', value)}
                        />
                        <div className="input-group-text form-button ms-1 invisible" />
                    </div>
                </div>
                <div className="col-6">
                    <div className="input-group mb-2">
                        <div className="input-group-text w-40">Text qualifier:</div>
                        <Form property={PropertiesService.property(actionType, 'textQualifier')}
                            value={textQualifier}
                            onChange={(value: string) => onValueChange('textQualifier', value)}
                        />
                        <div className="input-group-text form-button ms-1">
                            <img src={IconVariables} className="icon" alt="Variables" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-6">
                    <div className="input-group mb-2">
                        <span className="input-group-text w-40">Line break:</span>
                        <Form property={PropertiesService.property(actionType, 'lineBreak')}
                            value={lineBreak}
                            onChange={(value: string) => onValueChange('lineBreak', value)}
                        />
                        <div className="input-group-text form-button ms-1 invisible" />
                    </div>
                </div>
                <div className="col-6">
                    <div className="input-group mb-2">
                        <div className="input-group-text w-40">Start row:</div>
                        <Form property={PropertiesService.property(actionType, 'startRow')}
                            value={startRow}
                            onChange={(value: string) => onValueChange('startRow', value)}
                        />
                        <div className="input-group-text form-button ms-1">
                            <img src={IconVariables} className="icon" alt="Variables" />
                        </div>
                    </div>
                </div>
            </div>
            <p className="mb-0">Body:</p>
            <BlockArea action={act}
                placeholder="Drop Sequence Here"
                activity={bodyActivity}
                onAdd={onAddActivity}
                onContextMenu={onContextMenu}
            />
        </div>
    )
}

export default ForEach