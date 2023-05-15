import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    KeyboardPressKey,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const PressKey: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as KeyboardPressKey,
        props = act.props,
        [keys, setKeys] = useState(props.keys),
        [isCombination, setIsCombination] = useState(props.isCombination)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['keys', 'isCombination'].includes(updating.which)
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
    }, [props, props.keys, props.isCombination])

    const resetLayout = () => {
        setKeys(props.keys)
        setIsCombination(props.isCombination)
    }

    const onKeysChange = (value: string) => {
        props.keys = value
        resetLayout()
    }

    const onIsCombinationChange = (value: boolean) => {
        props.isCombination = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-10">Keys:</span>
                <Form property={properties.keys}
                    value={keys}
                    onChange={onKeysChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <label className="form-check">
                <span className="form-check-label me-1">Is combination:</span>
                <Form property={properties.isCombination}
                    value={isCombination}
                    onChange={onIsCombinationChange}
                />
            </label>
        </>
    )
}

export default PressKey