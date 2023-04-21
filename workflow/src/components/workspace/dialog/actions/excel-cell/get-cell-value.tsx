import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../components/select'
import {
    ExcelCellGetCellValue,
    IViewProps
} from '../../../../../lib/actions'
import { VARIABLE_TYPE } from '../../../../../lib/constants'


const GetCellValue: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelCellGetCellValue,
        data = act.data,
        [address, setAddress] = useState(data.address),
        [variableType, setVariableType] = useState(data.variableType),
        [variableName, setVariableName] = useState(data.variableName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setAddress(data.address)
        setVariableType(data.variableType)
        setVariableName(data.variableName)
    }

    const onAddressChange = (value: string) => {
        data.address = value
        act.ForceRedering()
        resetLayout()
    }

    const onVariableTypeChange = (value: string) => {
        data.variableType = value
        resetLayout()
    }

    const onVariableNameChange = (value: string) => {
        data.variableName = value
        act.ForceRedering()
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Address:</span>
                <input type="text" className="form-control"
                    value={address}
                    onChange={e => onAddressChange(e.target.value)}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Variable Type:</span>
                <Select className="form-control border-0 p-0"
                    options={VARIABLE_TYPE}
                    value={variableType}
                    onChange={onVariableTypeChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">Variable:</span>
                <Select className="form-control border-0 p-0"
                    options={[]}
                    value={variableName}
                    onChange={onVariableNameChange}
                />
            </div>
        </>
    )
}

export default GetCellValue