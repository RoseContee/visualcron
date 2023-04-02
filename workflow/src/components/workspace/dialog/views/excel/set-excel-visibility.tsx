import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    ExcelSetExcelVisibility,
    IViewProps
} from '../../../../../lib/control'

const SetExcelVisibility: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    const ctrl = control as ExcelSetExcelVisibility,
        data = ctrl.data,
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