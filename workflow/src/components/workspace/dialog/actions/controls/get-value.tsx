import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ControlsGetValue, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const GetValue: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ControlsGetValue,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [variableType, setVariableType] = useState(props.variableType),
        [variableName, setVariable] = useState(props.variableName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setVariableType(props.variableType)
        setVariable(props.variableName)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select and element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-40">Variable type:</span>
                <Form property={PropertiesService.property(actionType, 'variableType')}
                    value={variableType}
                    onChange={(value: string) => onValueChange('variableType', value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-40">Variable:</span>
                <Form property={PropertiesService.property(actionType, 'variableName')}
                    value={variableName}
                    onChange={(value: string) => onValueChange('variableName', value)}
                />
            </div>
        </>
    )
}

export default GetValue