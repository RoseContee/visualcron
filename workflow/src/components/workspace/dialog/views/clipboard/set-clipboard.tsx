import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, ClipboardSetClipboard
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const SetClipboard: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ClipboardSetClipboard,
        data = ctrl.data,
        [value, setValue] = useState(data.value)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setValue(data.value)
    }

    const onValueChange = (value: string) => {
        data.value = value
        resetLayout()
    }

    return (
        <div className="input-group">
            <span className="input-group-text me-1">Value:</span>
            <input className="form-control"
                value={value}
                onChange={e => onValueChange(e.target.value)}
            />
        </div>
    )
}
export default SetClipboard