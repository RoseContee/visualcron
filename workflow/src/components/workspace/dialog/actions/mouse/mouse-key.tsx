import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    MouseMouseKey,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'


const MouseKey: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as MouseMouseKey,
        props = act.props,
        [mouseButton, setMouseButton] = useState(props.mouseButton),
        [status, setStatus] = useState(props.status)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['mouseButton', 'status'].includes(updating.which)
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
    }, [props, props.mouseButton, props.status])

    const resetLayout = () => {
        setMouseButton(props.mouseButton)
        setStatus(props.status)
    }

    const onMouseButtonChange = (value: string) => {
        props.mouseButton = value
        resetLayout()
    }

    const onStatusChange = (value: string) => {
        props.status = value
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select and element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-10">Key:</span>
                <Form property={properties.mouseButton}
                    value={mouseButton}
                    onChange={onMouseButtonChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-10">Status:</span>
                <Form property={properties.status}
                    value={status}
                    onChange={onStatusChange}
                />
            </div>
        </>
    )
}

export default MouseKey