import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    VariablesSetVariable,
    IViewProps
} from '../../../../../lib/actions'


const SetVariable: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as VariablesSetVariable,
        data = act.data,
        [variable, setVariable] = useState(data.variable),
        [value, setValue] = useState(data.value)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setVariable(data.variable)
        setValue(data.value)
    }

    const onVariableChange = (value: string) => {
        data.variable = value
        resetLayout()
    }

    const onValueChange = (value: string) => {
        data.value = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-20">Variable:</span>
                <input type="text" className="form-control"
                    value={variable}
                    onChange={e => onVariableChange(e.target.value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">Value:</span>
                <input type="text" className="form-control"
                    value={value}
                    onChange={e => onValueChange(e.target.value)}
                />
            </div>
        </>
    )
}

export default SetVariable