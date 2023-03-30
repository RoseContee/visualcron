import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, ExcelSetExcelVisibility, IExcelSetExcelVisibilityValueField
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const SetExcelVisibility: FC<Props> = ({ control }: Props): ReactElement => {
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

    const onValueChange = (which: IExcelSetExcelVisibilityValueField, value: boolean) => {
        ctrl.UpdateValue(which, value)
        resetLayout()
    }

    return (
        <label className="form-check">
            <span className="form-check-label me-1">Is visible:</span>
            <input type="checkbox" className="form-check-input"
                checked={visible}
                onChange={e => onValueChange('visible', e.target.checked)}
            />
        </label>
    )
}
export default SetExcelVisibility