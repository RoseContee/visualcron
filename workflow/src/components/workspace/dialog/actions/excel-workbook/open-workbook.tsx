import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    ExcelWorkbookOpenWorkbook,
    IViewProps
} from '../../../../../lib/actions'


const OpenWorkbook: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelWorkbookOpenWorkbook,
        data = act.data,
        [filename, setFilename] = useState(data.filename)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setFilename(data.filename)
    }

    const onFilenameChange = (value: string) => {
        data.filename = value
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
                    value={filename}
                    onChange={e => onFilenameChange(e.target.value)}
                />
            </div>
        </>
    )
}

export default OpenWorkbook