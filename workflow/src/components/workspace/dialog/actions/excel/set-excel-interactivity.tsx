import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelSetExcelInteractivity,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'


const SetExcelInteractivity: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelSetExcelInteractivity,
        props = act.props,
        [isInteractive, setIsInteractive] = useState(props.isInteractive)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['isInteractive'].includes(updating.which)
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
    }, [props, props.isInteractive])

    const resetLayout = () => {
        setIsInteractive(props.isInteractive)
    }

    const onIsInteractiveChange = (value: boolean) => {
        props.isInteractive = value
        resetLayout()
    }

    return (
        <div>
            <label className="form-check">
                <span className="form-check-label me-1">Is interactive:</span>
                <Form property={properties.isInteractive}
                    value={isInteractive}
                    onChange={onIsInteractiveChange}
                />
            </label>
        </div>
    )
}

export default SetExcelInteractivity