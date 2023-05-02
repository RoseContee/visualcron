import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelSetDisplayAlerts,
    IViewProps
} from '../../../../../lib/actions'


const SetDisplayAlerts: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as ExcelSetDisplayAlerts,
        props = act.props,
        [displayAlerts, setDisplayAlerts] = useState(props.displayAlerts)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.displayAlerts])

    const resetLayout = () => {
        setDisplayAlerts(props.displayAlerts)
    }

    const onDisplayAlertsChange = (value: boolean) => {
        props.displayAlerts = value
        act.updated = true
    }

    return (
        <div>
            <label className="form-check">
                <span className="form-check-label me-1">Display alerts:</span>
                <Form property={properties.displayAlerts}
                    value={displayAlerts}
                    onChange={onDisplayAlertsChange}
                />
            </label>
        </div>
    )
}

export default SetDisplayAlerts