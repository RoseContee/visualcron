import React, { FC, ReactElement, useEffect, useState } from 'react'
import { Checkbox } from '../../../../form'
import {
    ExcelSetDisplayAlerts,
    IViewProps
} from '../../../../../lib/actions'


const SetDisplayAlerts: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelSetDisplayAlerts,
        data = act.data,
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
                <Checkbox checked={displayAlerts}
                    onChange={onDisplayAlertsChange}
                />
            </label>
        </div>
    )
}

export default SetDisplayAlerts