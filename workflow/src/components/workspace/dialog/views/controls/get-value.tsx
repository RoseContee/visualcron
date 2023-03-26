import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../components/select'
import { BaseClass } from '../../../../../lib/control'
import { VARIABLE_TYPE } from '../../../../../lib/constants'

interface Props {
    control: BaseClass
}

const GetValue: FC<Props> = ({ control }: Props): ReactElement => {
    const data = control.data,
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

    const onValueChange = (which: string, value: string) => {
        control.UpdateValue(which, value)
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
                    onChange={(value: string) => onValueChange('variableType', value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-40">Variable:</span>
                <Select className="form-control border-0 p-0"
                    options={[]}
                    value={variable}
                    onChange={(value: string) => onValueChange('variable', value)}
                />
            </div>
        </>
    )
}
export default GetValue