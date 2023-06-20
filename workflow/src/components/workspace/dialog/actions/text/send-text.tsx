import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    TextSendText, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'

import IconVariables from '../../../../../assets/icons/variables.png'


const SendText: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as TextSendText,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [inputText, setInputText] = useState(props.inputText)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setInputText(props.inputText)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select an element</span>
            </div>
            <div className="input-group">
                <span className="input-group-text w-15">Text:</span>
                <Form property={PropertiesService.property(actionType, 'inputText')}
                    value={inputText}
                    onChange={(value: string) => onValueChange('inputText', value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default SendText