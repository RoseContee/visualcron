import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    WindowsResizeWindow, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'

import IconVariables from '../../../../../assets/icons/variables.png'


const ResizeWindow: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as WindowsResizeWindow,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [width, setWidth] = useState(props.width),
        [height, setHeight] = useState(props.height)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setWidth(props.width)
        setHeight(props.height)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select</span>
            </div>
            <div className="input-group mb-1">
                <span className="input-group-text w-15">Width:</span>
                <Form property={PropertiesService.property(actionType, 'width')}
                    value={width}
                    onChange={(value: string) => onValueChange('width', value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-15">Height:</span>
                <Form property={PropertiesService.property(actionType, 'height')}
                    value={height}
                    onChange={(value: string) => onValueChange('height', value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default ResizeWindow