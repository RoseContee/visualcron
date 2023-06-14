import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    LoopsGoTo, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const GoTo: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as LoopsGoTo,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [labelName, setLabelName] = useState(props.labelName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setLabelName(props.labelName)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <div className="input-group">
            <span className="input-group-text me-1">Label:</span>
            <Form property={PropertiesService.property(actionType, 'labelName')}
                value={labelName}
                onChange={(value: string) => onValueChange('labelName', value)}
            />
        </div>
    )
}

export default GoTo