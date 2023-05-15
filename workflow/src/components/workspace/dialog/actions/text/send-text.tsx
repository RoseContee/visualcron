import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    TextSendText,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const SendText: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as TextSendText,
        props = act.props,
        [inputText, setInputText] = useState(props.inputText)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['inputText'].includes(updating.which)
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
    }, [props, props.inputText])

    const resetLayout = () => {
        setInputText(props.inputText)
    }

    const onInputTextChange = (value: string) => {
        props.inputText = value
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select an element</span>
            </div>
            <div className="input-group">
                <span className="input-group-text w-15">Text:</span>
                <Form property={properties.inputText}
                    value={inputText}
                    onChange={onInputTextChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default SendText