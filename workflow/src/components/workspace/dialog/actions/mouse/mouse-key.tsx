import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../components/select'
import {
    MouseMouseKey,
    IViewProps
} from '../../../../../lib/actions'
import { MOUSE_KEYS, KEY_STATUS } from '../../../../../lib/constants'


const MouseKey: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as MouseMouseKey,
        data = act.data,
        [mouseButton, setMouseButton] = useState(data.mouseButton),
        [status, setStatus] = useState(data.status)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setMouseButton(data.mouseButton)
        setStatus(data.status)
    }

    const onMouseButtonChange = (value: string) => {
        data.mouseButton = value
        resetLayout()
    }

    const onStatusChange = (value: string) => {
        data.status = value
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select and element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-10">Key:</span>
                <Select className="form-control border-0 p-0"
                    options={MOUSE_KEYS}
                    value={mouseButton}
                    onChange={onMouseButtonChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-10">Status:</span>
                <Select className="form-control border-0 p-0"
                    options={KEY_STATUS}
                    value={status}
                    onChange={onStatusChange}
                />
            </div>
        </>
    )
}

export default MouseKey