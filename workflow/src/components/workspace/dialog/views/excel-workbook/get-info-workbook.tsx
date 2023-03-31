import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../components/select'
import {
    Base, ExcelWorkbookGetInfoWorkbook
} from '../../../../../lib/control'
import { VARIABLE_TYPE } from '../../../../../lib/constants'

interface Props {
    control: Base
}

const GetInfoWorkbook: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ExcelWorkbookGetInfoWorkbook,
        data = ctrl.data,
        [workbook, setWorkbook] = useState(data.workbook),
        [info, setInfo] = useState(data.info),
        [variableType, setVariableType] = useState(data.variableType),
        [variable, setVariable] = useState(data.variable)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setWorkbook(data.workbook)
        setInfo(data.info)
        setVariableType(data.variableType)
        setVariable(data.variable)
    }

    const onWorkbookChange = (value: string) => {
        data.workbook = value
        ctrl.ForceRedering()
        resetLayout()
    }

    const onInfoChange = (value: string) => {
        data.info = value
        resetLayout()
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
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Workbook:</span>
                <input type="text" className="form-control"
                    value={workbook}
                    onChange={e => onWorkbookChange(e.target.value)}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Info:</span>
                <input type="text" className="form-control"
                    value={info}
                    onChange={e => onInfoChange(e.target.value)}
                />
                <div className="input-group-text form-button px-1 ms-1">
                    Select
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Variable type:</span>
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
export default GetInfoWorkbook