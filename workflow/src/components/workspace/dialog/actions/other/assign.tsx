import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    OtherAssign,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const Assign: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as OtherAssign,
        props = act.props,
        [assignTo, setAssignTo] = useState(props.assignTo),
        [assignValue, setAssignValue] = useState(props.assignValue),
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
        setAssignTo(props.assignTo)
        setAssignValue(props.assignValue)
    }

    const onAssignToChange = (value: string) => {
        props.assignTo = value
        act.ForceRendering()
    }

    const onAssignValueChange = (value: string) => {
        props.assignValue = value
        act.ForceRendering()
    }

    return (
        <div className="input-group">
            <Form placeholder="To"
                property={properties.assignTo}
                value={assignTo}
                onChange={onAssignToChange}
            />
            <div className="input-group-text form-button ms-1">
                <img src={IconVariables} className="icon" alt="Variables" />
            </div>
            <span className="input-group-text mx-1">=</span>
            <Form placeholder="Enter a VB expression"
                property={properties.assignValue}
                value={assignValue}
                onChange={onAssignValueChange}
            />
            <div className="input-group-text form-button ms-1">
                <img src={IconVariables} className="icon" alt="Variables" />
            </div>
        </div>
    )
}

export default Assign