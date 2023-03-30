import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, ExcelSetExcelInteractivity, IExcelSetExcelInteractivityValueField
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const SetExcelInteractivity: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ExcelSetExcelInteractivity,
        data = ctrl.data,
        [interactive, setInteractive] = useState(data.interactive)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setInteractive(data.interactive)
    }

    const onValueChange = (which: IExcelSetExcelInteractivityValueField, value: boolean) => {
        ctrl.UpdateValue(which, value)
        resetLayout()
    }

    return (
        <label className="form-check">
            <span className="form-check-label me-1">Is interactive:</span>
            <input type="checkbox" className="form-check-input"
                checked={interactive}
                onChange={e => onValueChange('interactive', e.target.checked)}
            />
        </label>
    )
}
export default SetExcelInteractivity