import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    OtherAssign, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'

import IconVariables from '../../../../../assets/icons/variables.png'


const Assign: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as OtherAssign,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [assignTo, setAssignTo] = useState(props.assignTo),
        [assignValue, setAssignValue] = useState(props.assignValue)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setAssignTo(props.assignTo)
        setAssignValue(props.assignValue)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <div className="input-group">
            <Form property={PropertiesService.property(actionType, 'assignTo')}
                value={assignTo}
                onChange={(value: string) => onValueChange('assignTo', value)}
            />
            <div className="input-group-text form-button ms-1">
                <img src={IconVariables} className="icon" alt="Variables" />
            </div>
            <span className="input-group-text mx-1">=</span>
            <Form property={PropertiesService.property(actionType, 'assignValue')}
                value={assignValue}
                onChange={(value: string) => onValueChange('assignValue', value)}
            />
            <div className="input-group-text form-button ms-1">
                <img src={IconVariables} className="icon" alt="Variables" />
            </div>
        </div>
    )
}

export default Assign