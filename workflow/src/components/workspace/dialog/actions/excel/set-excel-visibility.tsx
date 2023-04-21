import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    ExcelSetExcelVisibility,
    IViewProps
} from '../../../../../lib/actions'


const SetExcelVisibility: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelSetExcelVisibility,
        data = act.data,
        [isVisible, setIsVisible] = useState(data.isVisible)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setIsVisible(data.isVisible)
    }

    const onIsVisibleChange = (value: boolean) => {
        data.isVisible = value
        resetLayout()
    }

    return (
        <div>
            <label className="form-check">
                <span className="form-check-label me-1">Is visible:</span>
                <input type="checkbox" className="form-check-input"
                    checked={isVisible}
                    onChange={e => onIsVisibleChange(e.target.checked)}
                />
            </label>
        </div>
    )
}

export default SetExcelVisibility