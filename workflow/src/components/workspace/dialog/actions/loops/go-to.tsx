import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    LoopsGoTo,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'


const GoTo: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as LoopsGoTo,
        props = act.props,
        [labelName, setLabelName] = useState(props.labelName)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['labelName'].includes(updating.which)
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
    }, [props, props.labelName])

    const resetLayout = () => {
        setLabelName(props.labelName)
    }

    const onLabelNameChange = (value: string) => {
        props.labelName = value
        resetLayout()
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