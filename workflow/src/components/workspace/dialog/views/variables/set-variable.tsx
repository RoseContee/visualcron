import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, VariablesSetVariable, IVariablesSetVariableValueField
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const SetVariable: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as VariablesSetVariable,
        data = ctrl.data,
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

    const onValueChange = (which: IVariablesSetVariableValueField, value: string | boolean) => {
        ctrl.UpdateValue(which, value)
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-20">Variable:</span>
                <input type="text" className="form-control"
                    value={variable}
                    onChange={e => onValueChange('variable', e.target.value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">Value:</span>
                <input type="text" className="form-control"
                    value={value}
                    onChange={e => onValueChange('value', e.target.value)}
                />
            </div>
        </>
    )
}
export default SetVariable