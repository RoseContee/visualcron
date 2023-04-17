import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    ExcelWorkbookSaveWorkbook,
    IViewProps
} from '../../../../../lib/actions'


const SaveWorkbook: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelWorkbookSaveWorkbook,
        data = act.data,
        [workbook, setWorkbook] = useState(data.workbook)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setWorkbook(data.workbook)
    }

    const onWorkbookChange = (value: string) => {
        data.workbook = value
        act.ForceRedering()
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group">
                <span className="input-group-text me-1">Workbook:</span>
                <input type="text" className="form-control"
                    value={workbook}
                    onChange={e => onWorkbookChange(e.target.value)}
                />
            </div>
        </>
    )
}

export default SaveWorkbook