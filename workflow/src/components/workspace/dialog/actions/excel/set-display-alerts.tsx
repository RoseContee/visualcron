import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelSetDisplayAlerts,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'


const SetDisplayAlerts: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelSetDisplayAlerts,
        props = act.props,
        [displayAlerts, setDisplayAlerts] = useState(props.displayAlerts)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['displayAlerts'].includes(updating.which)
                && action.index === selectedAction
            ) {
                resetLayout()
                updatingProperty(null)
            }
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.displayAlerts])

    const resetLayout = () => {
        setDisplayAlerts(props.displayAlerts)
    }

    const onDisplayAlertsChange = (value: boolean) => {
        props.displayAlerts = value
        resetLayout()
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