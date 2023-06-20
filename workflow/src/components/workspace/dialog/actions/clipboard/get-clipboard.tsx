import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ClipboardGetClipboard, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const GetClipboard: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ClipboardGetClipboard,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [variableType, setVariableType] = useState(props.variableType),
        [variableName, setVariableName] = useState(props.variableName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setVariableType(props.variableType)
        setVariableName(props.variableName)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <>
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

export default GetClipboard