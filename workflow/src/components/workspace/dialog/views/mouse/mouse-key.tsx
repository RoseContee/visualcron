import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../components/select'
import {
    Base, MouseMouseKey
} from '../../../../../lib/control'
import { MOUSE_KEYS, KEY_STATUS } from '../../../../../lib/constants'

interface Props {
    control: Base
}

const MouseKey: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as MouseMouseKey,
        data = ctrl.data,
        [key, setKey] = useState(data.key),
        [status, setStatus] = useState(data.status)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setKey(data.key)
        setStatus(data.status)
    }

    const onKeyChange = (value: string) => {
        data.key = value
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
                    value={key}
                    onChange={onKeyChange}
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