import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    FileWaitForFile, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'

import IconVariables from '../../../../../assets/icons/variables.png'


const WaitForFile: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as FileWaitForFile,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [filePath, setFilePath] = useState(props.filePath),
        [waitForFileTime, setWaitForFileTime] = useState(props.waitForFileTime),
        [throwException, setThrowException] = useState(props.throwException)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setFilePath(props.filePath)
        setWaitForFileTime(props.waitForFileTime)
        setThrowException(props.throwException)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">File path:</span>
                <Form property={PropertiesService.property(actionType, 'filePath')}
                    value={filePath}
                    onChange={(value: string) => onValueChange('filePath', value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Wait for file:</span>
                <Form property={PropertiesService.property(actionType, 'waitForFileTime')}
                    value={waitForFileTime}
                    onChange={(value: string) => onValueChange('waitForFileTime', value)}
                />
                <span className="input-group-text ms-1">ms</span>
            </div>
            <label className="form-check">
                <Form property={PropertiesService.property(actionType, 'throwException')}
                    value={throwException}
                    onChange={(value: string) => onValueChange('throwException', value)}
                />
                <span className="form-check-label ms-1">Throw Exception</span>
            </label>
        </>
    )
}

export default WaitForFile