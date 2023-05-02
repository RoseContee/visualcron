import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    MouseMouseKey,
    IViewProps
} from '../../../../../lib/actions'


const MouseKey: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as MouseMouseKey,
        props = act.props,
        [mouseButton, setMouseButton] = useState(props.mouseButton),
        [status, setStatus] = useState(props.status)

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
        act.updated = true
    }

    const onStatusChange = (value: string) => {
        props.status = value
        act.updated = true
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