import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ClipboardGetClipboard,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'


const GetClipboard: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ClipboardGetClipboard,
        props = act.props,
        [variableType, setVariableType] = useState(props.variableType),
        [variableName, setVariableName] = useState(props.variableName)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['variableType', 'variableName'].includes(updating.which)
                && action.index === selectedAction
            ) {
                resetLayout()
                updatingProperty(null)
            }
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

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
        resetLayout()
    }

    const onVariableNameChange = (value: string) => {
        props.variableName = value
        resetLayout()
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