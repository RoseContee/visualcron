import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../components/select'
import {
    ControlsGetValue,
    IViewProps
} from '../../../../../lib/actions'
import { VARIABLE_TYPE } from '../../../../../lib/constants'


const GetValue: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ControlsGetValue,
        data = act.data,
        [variableType, setVariableType] = useState(data.variableType),
        [variableName, setVariable] = useState(data.variableName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setVariableType(data.variableType)
        setVariable(data.variableName)
    }

    const onVariableTypeChange = (value: string) => {
        data.variableType = value
        resetLayout()
    }

    const onVariableNameChange = (value: string) => {
        data.variableName = value
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select and element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-40">Variable type:</span>
                <Select className="form-control border-0 p-0"
                    options={VARIABLE_TYPE}
                    value={variableType}
                    onChange={onVariableTypeChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-40">Variable:</span>
                <Select className="form-control border-0 p-0"
                    options={[]}
                    value={variableName}
                    onChange={onVariableNameChange}
                />
            </div>
        </>
    )
}

export default GetValue