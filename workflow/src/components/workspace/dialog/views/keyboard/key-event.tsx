import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../components/select'
import { BaseClass } from '../../../../../lib/control'
import { KEYBOARD_KEYS, KEY_STATUS } from '../../../../../lib/constants'

interface Props {
    control: BaseClass
}

const KeyEvent: FC<Props> = ({ control }: Props): ReactElement => {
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
            <div className="input-group mb-2">
                <span className="input-group-text w-15">Key:</span>
                <Select className="form-control border-0 p-0"
                    options={KEYBOARD_KEYS}
                    value={key}
                    onChange={(value: string) => onValueChange('key', value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-15">Status:</span>
                <Select className="form-control border-0 p-0"
                    options={KEY_STATUS}
                    value={status}
                    onChange={(value: string) => onValueChange('status', value)}
                />
            </div>
        </>
    )
}
export default KeyEvent