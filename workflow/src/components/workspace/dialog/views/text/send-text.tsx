import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, TextSendText, ITextSendTextValueField
} from '../../../../../lib/control'

import IconVariables from '../../../../../assets/icons/variables.png'

interface Props {
    control: Base
}

const SendText: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as TextSendText,
        data = ctrl.data,
        [text, setText] = useState(data.text)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setText(data.text)
    }

    const onValueChange = (which: ITextSendTextValueField, value: string) => {
        ctrl.UpdateValue(which, value)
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
                    onChange={e => onValueChange('text', e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}
export default SendText