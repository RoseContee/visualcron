import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    FileDownloadFile, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'

import IconVariables from '../../../../../assets/icons/variables.png'


const DownloadFile: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as FileDownloadFile,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [url, setURL] = useState(props.url),
        [filePath, setFilePath] = useState(props.filePath)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setURL(props.url)
        setFilePath(props.filePath)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">URL address:</span>
                <Form property={PropertiesService.property(actionType, 'url')}
                    value={url}
                    onChange={(value: string) => onValueChange('url', value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">File path:</span>
                <Form property={PropertiesService.property(actionType, 'filePath')}
                    value={filePath}
                    onChange={(value: string) => onValueChange('filePath', value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default DownloadFile