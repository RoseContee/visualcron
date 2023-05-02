import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ClipboardGetClipboard,
    IViewProps
} from '../../../../../lib/actions'


const GetClipboard: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as ClipboardGetClipboard,
        props = act.props,
        [variableType, setVariableType] = useState(props.variableType),
        [variableName, setVariableName] = useState(props.variableName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.variableType, props.variableName])

    const resetLayout = () => {
        setVariableType(props.variableType)
        setVariableName(props.variableName)
    }

    const onVariableTypeChange = (value: string) => {
        props.variableType = value
        act.updated = true
    }

    const onVariableNameChange = (value: string) => {
        props.variableName = value
        act.updated = true
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-40">Variable type:</span>
                <Form property={properties.variableType}
                    value={variableType}
                    onChange={onVariableTypeChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-40">Variable:</span>
                <Form property={properties.variableName}
                    value={variableName}
                    onChange={onVariableNameChange}
                />
            </div>
        </>
    )
}

export default GetClipboard