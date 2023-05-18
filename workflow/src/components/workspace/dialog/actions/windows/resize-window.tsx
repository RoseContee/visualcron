import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    WindowsResizeWindow,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const ResizeWindow: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as WindowsResizeWindow,
        props = act.props,
        [width, setWidth] = useState(props.width),
        [height, setHeight] = useState(props.height),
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
        setWidth(props.width)
        setHeight(props.height)
    }

    const onWidthChange = (value: string) => {
        props.width = value
        act.ForceRendering()
    }

    const onHeightChange = (value: string) => {
        props.height = value
        act.ForceRendering()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select</span>
            </div>
            <div className="input-group mb-1">
                <span className="input-group-text w-15">Width:</span>
                <Form property={properties.width}
                    value={width}
                    onChange={onWidthChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-15">Height:</span>
                <Form property={properties.height}
                    value={height}
                    onChange={onHeightChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default ResizeWindow