import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    ExcelSetExcelInteractivity,
    IViewProps
} from '../../../../../lib/actions'


const SetExcelInteractivity: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelSetExcelInteractivity,
        data = act.data,
        [isInteractive, setIsInteractive] = useState(data.isInteractive)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setIsInteractive(data.isInteractive)
    }

    const onIsInteractiveChange = (value: boolean) => {
        data.isInteractive = value
        resetLayout()
    }

    return (
        <div>
            <label className="form-check">
                <span className="form-check-label me-1">Is interactive:</span>
                <input type="checkbox" className="form-check-input"
                    checked={isInteractive}
                    onChange={e => onIsInteractiveChange(e.target.checked)}
                />
            </label>
        </div>
    )
}

export default SetExcelInteractivity