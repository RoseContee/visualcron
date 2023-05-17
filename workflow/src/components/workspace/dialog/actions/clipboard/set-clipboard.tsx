import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ClipboardSetClipboard,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const SetClipboard: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ClipboardSetClipboard,
        props = act.props,
        [value, setValue] = useState(props.value),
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
        setValue(props.value)
    }

    const onValueChange = (value: string) => {
        props.value = value
        act.ForceRendering()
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