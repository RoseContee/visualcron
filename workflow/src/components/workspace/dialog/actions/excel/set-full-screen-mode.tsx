import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelSetFullScreenMode,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'


const SetFullScreenMode: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelSetFullScreenMode,
        props = act.props,
        [fullScreen, setFullScreen] = useState(props.fullScreen)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['fullScreen'].includes(updating.which)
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
    }, [props, props.fullScreen])

    const resetLayout = () => {
        setFullScreen(props.fullScreen)
    }

    const onFullScreenChange = (value: boolean) => {
        props.fullScreen = value
        resetLayout()
    }

    return (
        <div>
            <label className="form-check">
                <span className="form-check-label me-1">Full screen:</span>
                <Form property={properties.fullScreen}
                    value={fullScreen}
                    onChange={onFullScreenChange}
                />
            </label>
        </div>
    )
}

export default SetFullScreenMode