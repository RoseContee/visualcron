import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, ExcelWorkbookUnfreezeWorkbookPanes
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const UnfreezeWorkbookPanes: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ExcelWorkbookUnfreezeWorkbookPanes,
        data = ctrl.data,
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
                    value={workbook}
                    onChange={e => onWorkbookChange(e.target.value)}
                />
            </div>
        </>
    )
}
export default UnfreezeWorkbookPanes