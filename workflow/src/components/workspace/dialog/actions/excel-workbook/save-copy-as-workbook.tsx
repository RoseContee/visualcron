import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    ExcelWorkbookSaveCopyAsWorkbook,
    IViewProps
} from '../../../../../lib/actions'


const SaveCopyAsWorkbook: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelWorkbookSaveCopyAsWorkbook,
        data = act.data,
        [workbook, setWorkbook] = useState(data.workbook),
        [fileName, setFileName] = useState(data.fileName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setWorkbook(data.workbook)
        setFileName(data.fileName)
    }

    const onWorkbookChange = (value: string) => {
        data.workbook = value
        act.ForceRedering()
        resetLayout()
    }

    const onFileNameChange = (value: string) => {
        data.fileName = value
        act.ForceRedering()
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
                <span className="input-group-text w-20">File name:</span>
                <input type="text" className="form-control"
                    value={fileName}
                    onChange={e => onFileNameChange(e.target.value)}
                />
            </div>
        </>
    )
}

export default SaveCopyAsWorkbook