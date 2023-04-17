import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    ClipboardSetClipboard,
    IViewProps
} from '../../../../../lib/actions'


const SetClipboard: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ClipboardSetClipboard,
        data = act.data,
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