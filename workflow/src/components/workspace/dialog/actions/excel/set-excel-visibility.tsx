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
        [visible, setVisible] = useState(data.visible)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setVisible(data.visible)
    }

    const onVisibleChange = (value: boolean) => {
        data.visible = value
        resetLayout()
    }

    return (
        <div>
            <label className="form-check">
                <span className="form-check-label me-1">Is visible:</span>
                <input type="checkbox" className="form-check-input"
                    checked={visible}
                    onChange={e => onVisibleChange(e.target.checked)}
                />
            </label>
        </div>
    )
}

export default SetExcelVisibility