import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    ExcelWorkbookSaveCopyAsWorkbook,
    IViewProps
} from '../../../../../lib/control'

const SaveCopyAsWorkbook: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    const ctrl = control as ExcelWorkbookSaveCopyAsWorkbook,
        data = ctrl.data,
        [workbook, setWorkbook] = useState(data.workbook),
        [filename, setFilename] = useState(data.filename)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setWorkbook(data.workbook)
        setFilename(data.filename)
    }

    const onWorkbookChange = (value: string) => {
        data.workbook = value
        ctrl.ForceRedering()
        resetLayout()
    }

    const onFilenameChange = (value: string) => {
        data.filename = value
        ctrl.ForceRedering()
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
                    value={filename}
                    onChange={e => onFilenameChange(e.target.value)}
                />
            </div>
        </>
    )
}
export default SaveCopyAsWorkbook