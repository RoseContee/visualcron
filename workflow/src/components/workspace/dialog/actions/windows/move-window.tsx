import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    WindowsMoveWindow, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'

import IconVariables from '../../../../../assets/icons/variables.png'


const MoveWindow: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as WindowsMoveWindow,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [x, setX] = useState(props.x),
        [y, setY] = useState(props.y)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setX(props.x)
        setY(props.y)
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
                <span className="input-group-text w-5">X:</span>
                <Form property={PropertiesService.property(actionType, 'x')}
                    value={x}
                    onChange={(value: string) => onValueChange('x', value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-5">Y:</span>
                <Form property={PropertiesService.property(actionType, 'y')}
                    value={y}
                    onChange={(value: string) => onValueChange('y', value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default MoveWindow