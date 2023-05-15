import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    VariablesSetVariable,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'


const SetVariable: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as VariablesSetVariable,
        props = act.props,
        [variable, setVariable] = useState(props.variable),
        [value, setValue] = useState(props.value)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['variable', 'value'].includes(updating.which)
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
    }, [props, props.variable, props.value])

    const resetLayout = () => {
        setVariable(props.variable)
        setValue(props.value)
    }

    const onVariableChange = (value: string) => {
        props.variable = value
        resetLayout()
    }

    const onValueChange = (value: string) => {
        props.value = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-20">Variable:</span>
                <Form property={properties.variable}
                    value={variable}
                    onChange={onVariableChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">Value:</span>
                <Form property={properties.value}
                    value={value}
                    onChange={onValueChange}
                />
            </div>
        </>
    )
}

export default SetVariable