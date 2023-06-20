import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    WindowsMoveWindow,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const MoveWindow: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as WindowsMoveWindow,
        props = act.props,
        [x, setX] = useState(props.x),
        [y, setY] = useState(props.y),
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
        setX(props.x)
        setY(props.y)
    }

    const onXChange = (value: string) => {
        props.x = value
        act.ForceRendering()
    }

    const onYChange = (value: string) => {
        props.y = value
        act.ForceRendering()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select</span>
            </div>
            <div className="input-group mb-1">
                <span className="input-group-text w-5">X:</span>
                <Form property={properties.x}
                    value={x}
                    onChange={onXChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-5">Y:</span>
                <Form property={properties.y}
                    value={y}
                    onChange={onYChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default MoveWindow