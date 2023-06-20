import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    VariablesSetVariable,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const SetVariable: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as VariablesSetVariable,
        props = act.props,
        [variable, setVariable] = useState(props.variable),
        [value, setValue] = useState(props.value),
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
        setVariable(props.variable)
        setValue(props.value)
    }

    const onVariableChange = (value: string) => {
        props.variable = value
        act.ForceRendering()
    }

    const onValueChange = (value: string) => {
        props.value = value
        act.ForceRendering()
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