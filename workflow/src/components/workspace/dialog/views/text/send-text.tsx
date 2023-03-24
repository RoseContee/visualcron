import React, { FC, ReactElement, useEffect, useState } from 'react'
import { BaseClass } from '../../../../../lib/control'

import IconVariables from '../../../../../assets/images/icons/variables.png'

interface Props {
    control: BaseClass
}

const SendText: FC<Props> = ({ control }: Props): ReactElement => {
    const data = control.data,
        [text, setText] = useState(data.text)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setText(data.text)
    }

    const onTextChange = (name: string) => {
        control.UpdateValue('text', name, true)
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