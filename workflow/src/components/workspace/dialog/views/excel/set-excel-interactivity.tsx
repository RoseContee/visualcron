import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, ExcelSetExcelInteractivity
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

    const onInteractiveChange = (value: boolean) => {
        data.interactive = value
        resetLayout()
    }

    return (
        <div>
            <label className="form-check">
                <span className="form-check-label me-1">Is interactive:</span>
                <input type="checkbox" className="form-check-input"
                    checked={interactive}
                    onChange={e => onInteractiveChange(e.target.checked)}
                />
            </label>
        </div>
    )
}
export default SetExcelInteractivity