import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    LoopsGoTo,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const GoTo: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as LoopsGoTo,
        props = act.props,
        [labelName, setLabelName] = useState(props.labelName),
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
        setLabelName(props.labelName)
    }

    const onLabelNameChange = (value: string) => {
        props.labelName = value
        act.ForceRendering()
    }

    return (
        <div className="input-group">
            <span className="input-group-text me-1">Label:</span>
            <Form property={properties.labelName}
                value={labelName}
                onChange={onLabelNameChange}
            />
        </div>
    )
}

export default GoTo