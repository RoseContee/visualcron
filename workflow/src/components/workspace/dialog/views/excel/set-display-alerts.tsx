import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    ExcelSetDisplayAlerts,
    IViewProps
} from '../../../../../lib/control'

const SetDisplayAlerts: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    const ctrl = control as ExcelSetDisplayAlerts,
        data = ctrl.data,
        [displayAlerts, setDisplayAlerts] = useState(data.displayAlerts)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setDisplayAlerts(data.displayAlerts)
    }

    const onDisplayAlertsChange = (value: boolean) => {
        data.displayAlerts = value
        resetLayout()
    }

    return (
        <div>
            <label className="form-check">
                <span className="form-check-label me-1">Display alerts:</span>
                <input type="checkbox" className="form-check-input"
                    checked={displayAlerts}
                    onChange={e => onDisplayAlertsChange(e.target.checked)}
                />
            </label>
        </div>
    )
}
export default SetDisplayAlerts