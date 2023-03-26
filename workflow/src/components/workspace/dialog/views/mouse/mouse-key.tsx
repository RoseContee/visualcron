import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../components/select'
import { BaseClass } from '../../../../../lib/control'
import { MOUSE_KEY, MOUSE_KEY_STATUS } from '../../../../../lib/constants'

interface Props {
    control: BaseClass
}

const MouseKey: FC<Props> = ({ control }: Props): ReactElement => {
    const data = control.data,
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

    const onValueChange = (which: string, value: string) => {
        control.UpdateValue(which, value)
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
                    options={MOUSE_KEY}
                    value={key}
                    onChange={(value: string) => onValueChange('key', value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-10">Status:</span>
                <Select className="form-control border-0 p-0"
                    options={MOUSE_KEY_STATUS}
                    value={status}
                    onChange={(value: string) => onValueChange('status', value)}
                />
            </div>
        </>
    )
}
export default MouseKey