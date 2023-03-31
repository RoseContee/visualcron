import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, ExcelWorkbookOpenWorkbook
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const OpenWorkbook: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ExcelWorkbookOpenWorkbook,
        data = ctrl.data,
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
        ctrl.ForceRedering()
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