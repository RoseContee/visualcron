import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    KeyboardKeyEvent,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const KeyEvent: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as KeyboardKeyEvent,
        props = act.props,
        [key, setKey] = useState(props.key),
        [status, setStatus] = useState(props.status),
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
        setKey(props.key)
        setStatus(props.status)
    }

    const onKeyChange = (value: string) => {
        props.key = value
        act.ForceRendering()
    }

    const onStatusChange = (value: string) => {
        props.status = value
        act.ForceRendering()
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