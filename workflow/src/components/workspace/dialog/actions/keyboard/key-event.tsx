import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    KeyboardKeyEvent, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const KeyEvent: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as KeyboardKeyEvent,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [key, setKey] = useState(props.key),
        [status, setStatus] = useState(props.status)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setKey(props.key)
        setStatus(props.status)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-15">Key:</span>
                <Form property={PropertiesService.property(actionType, 'key')}
                    value={key}
                    onChange={(value: string) => onValueChange('key', value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-15">Status:</span>
                <Form property={PropertiesService.property(actionType, 'status')}
                    value={status}
                    onChange={(value: string) => onValueChange('status', value)}
                />
            </div>
        </>
    )
}

export default KeyEvent