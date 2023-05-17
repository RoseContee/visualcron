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
        [to, setTo] = useState(props.to),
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
        setTo(props.to)
        setValue(props.value)
    }

    const onToChange = (value: string) => {
        props.to = value
        act.ForceRendering()
    }

    const onValueChange = (value: string) => {
        props.value = value
        act.ForceRendering()
    }

    return (
        <div className="input-group">
            <Form placeholder="To"
                property={properties.to}
                value={to}
                onChange={onToChange}
            />
            <div className="input-group-text form-button ms-1">
                <img src={IconVariables} className="icon" alt="Variables" />
            </div>
            <span className="input-group-text mx-1">=</span>
            <Form placeholder="Enter a VB expression"
                property={properties.value}
                value={value}
                onChange={onValueChange}
            />
            <div className="input-group-text form-button ms-1">
                <img src={IconVariables} className="icon" alt="Variables" />
            </div>
        </div>
    )
}

export default Assign