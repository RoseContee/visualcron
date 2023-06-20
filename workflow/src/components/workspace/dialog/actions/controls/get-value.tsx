import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ControlsGetValue,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const GetValue: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ControlsGetValue,
        props = act.props,
        [variableType, setVariableType] = useState(props.variableType),
        [variableName, setVariable] = useState(props.variableName),
        [rendering, setRendering] = useState(0)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setRendering(store.getState().actions.rendering)
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setVariableType(props.variableType)
        setVariable(props.variableName)
    }

    const onVariableTypeChange = (value: string) => {
        props.variableType = value
        act.ForceRendering()
    }

    const onVariableNameChange = (value: string) => {
        props.variableName = value
        act.ForceRendering()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select and element</span>
            </div>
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

export default GetValue