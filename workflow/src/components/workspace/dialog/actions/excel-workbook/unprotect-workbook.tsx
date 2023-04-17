import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    ExcelWorkbookUnprotectWorkbook,
    IViewProps
} from '../../../../../lib/actions'


const UnprotectWorkbook: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelWorkbookUnprotectWorkbook,
        data = act.data,
        [workbook, setWorkbook] = useState(data.workbook),
        [password, setPassword] = useState(data.password)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setWorkbook(data.workbook)
        setPassword(data.password)
    }

    const onWorkbookChange = (value: string) => {
        data.workbook = value
        act.ForceRedering()
        resetLayout()
    }

    const onPasswordChange = (value: string) => {
        data.password = value
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-20">Workbook:</span>
                <input type="text" className="form-control"
                    value={workbook}
                    onChange={e => onWorkbookChange(e.target.value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">Password:</span>
                <input type="text" className="form-control"
                    value={password}
                    onChange={e => onPasswordChange(e.target.value)}
                />
            </div>
        </>
    )
}

export default UnprotectWorkbook