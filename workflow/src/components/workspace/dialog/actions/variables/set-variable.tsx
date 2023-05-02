import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    VariablesSetVariable,
    IViewProps
} from '../../../../../lib/actions'


const SetVariable: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as VariablesSetVariable,
        props = act.props,
        [variable, setVariable] = useState(props.variable),
        [value, setValue] = useState(props.value)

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
        act.updated = true
    }

    const onValueChange = (value: string) => {
        props.value = value
        act.updated = true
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