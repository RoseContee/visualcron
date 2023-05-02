import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    TextSendText,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const SendText: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as TextSendText,
        props = act.props,
        [text, setText] = useState(props.text)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.text])

    const resetLayout = () => {
        setText(props.text)
    }

    const onTextChange = (value: string) => {
        props.text = value
        act.updated = true
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select an element</span>
            </div>
            <div className="input-group">
                <span className="input-group-text w-15">Text:</span>
                <Form property={properties.text}
                    value={text}
                    onChange={onTextChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default SendText