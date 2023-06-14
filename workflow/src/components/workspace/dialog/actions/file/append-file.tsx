import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    FileAppendFile, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'

import IconVariables from '../../../../../assets/icons/variables.png'


const AppendFile: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as FileAppendFile,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [filePath, setFilePath] = useState(props.filePath),
        [text, setText] = useState(props.text)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setFilePath(props.filePath)
        setText(props.text)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-20">File path:</span>
                <Form property={PropertiesService.property(actionType, 'filePath')}
                    value={filePath}
                    onChange={(value: string) => onValueChange('filePath', value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">Text:</span>
                <Form property={PropertiesService.property(actionType, 'text')}
                    value={text}
                    onChange={(value: string) => onValueChange('text', value)}
                />
            </div>
        </>
    )
}

export default AppendFile