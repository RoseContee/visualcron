import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    MouseMouseKey, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const MouseKey: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as MouseMouseKey,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [mouseButton, setMouseButton] = useState(props.mouseButton),
        [status, setStatus] = useState(props.status)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setMouseButton(props.mouseButton)
        setStatus(props.status)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select and element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-10">Key:</span>
                <Form property={PropertiesService.property(actionType, 'mouseButton')}
                    value={mouseButton}
                    onChange={(value: string) => onValueChange('mouseButton', value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-10">Status:</span>
                <Form property={PropertiesService.property(actionType, 'status')}
                    value={status}
                    onChange={(value: string) => onValueChange('status', value)}
                />
            </div>
        </>
    )
}

export default MouseKey