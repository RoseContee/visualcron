import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../components/select'
import {
    Base, ClipboardGetClipboard
} from '../../../../../lib/control'
import { VARIABLE_TYPE } from '../../../../../lib/constants'

interface Props {
    control: Base
}

const GetClipboard: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ClipboardGetClipboard,
        data = ctrl.data,
        [variableType, setVariableType] = useState(data.variableType),
        [variable, setVariable] = useState(data.variable)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setVariableType(data.variableType)
        setVariable(data.variable)
    }

    const onVariableTypeChange = (value: string) => {
        data.variableType = value
        resetLayout()
    }

    const onVariableChange = (value: string) => {
        data.variable = value
        resetLayout()
    }

    return (
        <>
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
                    value={variable}
                    onChange={onVariableChange}
                />
            </div>
        </>
    )
}
export default GetClipboard