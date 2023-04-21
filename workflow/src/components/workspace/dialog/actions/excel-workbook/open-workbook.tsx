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
        [fileName, setFileName] = useState(data.fileName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setFileName(data.fileName)
    }

    const onFileNameChange = (value: string) => {
        data.fileName = value
        act.ForceRedering()
        resetLayout()
    }

    return (
        <div className="input-group">
            <span className="input-group-text me-1">File name:</span>
            <input type="text" className="form-control"
                value={fileName}
                onChange={e => onFileNameChange(e.target.value)}
            />
        </div>
    )
}

export default OpenWorkbook