import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    WindowsMoveWindow,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const MoveWindow: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as WindowsMoveWindow,
        props = act.props,
        [x, setX] = useState(props.x),
        [y, setY] = useState(props.y)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['x', 'y'].includes(updating.which)
                && action.index === selectedAction
            ) {
                resetLayout()
                updatingProperty(null)
            }
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.x, props.y])

    const resetLayout = () => {
        setX(props.x)
        setY(props.y)
    }

    const onXChange = (value: number) => {
        props.x = value
        resetLayout()
    }

    const onYChange = (value: number) => {
        props.y = value
        resetLayout()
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