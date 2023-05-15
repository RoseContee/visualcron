import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    KeyboardKeyEvent,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'


const KeyEvent: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as KeyboardKeyEvent,
        props = act.props,
        [key, setKey] = useState(props.key),
        [status, setStatus] = useState(props.status)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['key', 'status'].includes(updating.which)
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
    }, [props, props.key, props.status])

    const resetLayout = () => {
        setKey(props.key)
        setStatus(props.status)
    }

    const onKeyChange = (value: string) => {
        props.key = value
        resetLayout()
    }

    const onStatusChange = (value: string) => {
        props.status = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-15">Key:</span>
                <Form property={properties.key}
                    value={key}
                    onChange={onKeyChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-15">Status:</span>
                <Form property={properties.statue}
                    value={status}
                    onChange={onStatusChange}
                />
            </div>
        </>
    )
}

export default KeyEvent