import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ClipboardSetClipboard,
    IViewProps
} from '../../../../../lib/actions'


const SetClipboard: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as ClipboardSetClipboard,
        props = act.props,
        [value, setValue] = useState(props.value)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.value])

    const resetLayout = () => {
        setValue(props.value)
    }

    const onValueChange = (value: string) => {
        props.value = value
        act.updated = true
    }

    return (
        <div className="input-group">
            <span className="input-group-text me-1">Value:</span>
            <Form property={properties.value}
                value={value}
                onChange={onValueChange}
            />
        </div>
    )
}

export default SetClipboard