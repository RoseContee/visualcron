import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    MouseMouseKey,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const MouseKey: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as MouseMouseKey,
        props = act.props,
        [mouseButton, setMouseButton] = useState(props.mouseButton),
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
        setMouseButton(props.mouseButton)
        setStatus(props.status)
    }

    const onMouseButtonChange = (value: string) => {
        props.mouseButton = value
        act.ForceRendering()
    }

    const onStatusChange = (value: string) => {
        props.status = value
        act.ForceRendering()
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