import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelSetDisplayAlerts,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const SetDisplayAlerts: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelSetDisplayAlerts,
        props = act.props,
        [displayAlerts, setDisplayAlerts] = useState(props.displayAlerts),
        [rendering, setRendering] = useState(0)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setRendering(store.getState().actions.rendering)
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setDisplayAlerts(props.displayAlerts)
    }

    const onDisplayAlertsChange = (value: boolean) => {
        props.displayAlerts = value
        act.ForceRendering()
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