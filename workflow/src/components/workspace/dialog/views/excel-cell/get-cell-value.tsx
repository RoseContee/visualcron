import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../components/select'
import {
    Base, ExcelCellGetCellValue
} from '../../../../../lib/control'
import { VARIABLE_TYPE } from '../../../../../lib/constants'

interface Props {
    control: Base
}

const GetCellValue: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ExcelCellGetCellValue,
        data = ctrl.data,
        [address, setAddress] = useState(data.address),
        [variableType, setVariableType] = useState(data.variableType),
        [variable, setVariable] = useState(data.variable)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setAddress(data.address)
        setVariableType(data.variableType)
        setVariable(data.variable)
    }

    const onAddressChange = (value: string) => {
        data.address = value
        ctrl.ForceRedering()
        resetLayout()
    }

    const onVariableTypeChange = (value: string) => {
        data.variableType = value
        resetLayout()
    }

    const onVariableChange = (value: string) => {
        data.variable = value
        ctrl.ForceRedering()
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
                    value={variable}
                    onChange={onVariableChange}
                />
            </div>
        </>
    )
}
export default GetCellValue