import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../components/select'
import {
    ExcelWorkbookGetInfoWorkbook,
    IViewProps
} from '../../../../../lib/actions'
import { VARIABLE_TYPE } from '../../../../../lib/constants'


const GetInfoWorkbook: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelWorkbookGetInfoWorkbook,
        data = act.data,
        [workbook, setWorkbook] = useState(data.workbook),
        [info, setInfo] = useState(data.info),
        [variableType, setVariableType] = useState(data.variableType),
        [variableName, setVariableName] = useState(data.variableName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setWorkbook(data.workbook)
        setInfo(data.info)
        setVariableType(data.variableType)
        setVariableName(data.variableName)
    }

    const onWorkbookChange = (value: string) => {
        data.workbook = value
        act.ForceRedering()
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

    const onVariableNameChange = (value: string) => {
        data.variableName = value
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
                    value={variableName}
                    onChange={onVariableNameChange}
                />
            </div>
        </>
    )
}

export default GetInfoWorkbook