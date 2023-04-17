import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    TextSendText,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const SendText: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as TextSendText,
        data = act.data,
        [text, setText] = useState(data.text)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setText(data.text)
    }

    const onTextChange = (value: string) => {
        data.text = value
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select an element</span>
            </div>
            <div className="input-group">
                <span className="input-group-text w-15">Text:</span>
                <input type="text" className="form-control"
                    value={text}
                    onChange={e => onTextChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default SendText