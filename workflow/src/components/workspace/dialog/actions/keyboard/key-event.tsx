import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    KeyboardKeyEvent,
    IViewProps
} from '../../../../../lib/actions'


const KeyEvent: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as KeyboardKeyEvent,
        props = act.props,
        [key, setKey] = useState(props.key),
        [status, setStatus] = useState(props.status)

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
        act.updated = true
    }

    const onStatusChange = (value: string) => {
        props.status = value
        act.updated = true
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