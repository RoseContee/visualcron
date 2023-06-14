import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    FolderWaitForFolder, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'

import IconVariables from '../../../../../assets/icons/variables.png'


const WaitForFolder: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as FolderWaitForFolder,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [folderPath, setFolderPath] = useState(props.folderPath),
        [waitForFolderTime, setWaitForFolderTime] = useState(props.waitForFolderTime),
        [throwException, setThrowException] = useState(props.throwException)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setFolderPath(props.folderPath)
        setWaitForFolderTime(props.waitForFolderTime)
        setThrowException(props.throwException)
    }

    const onValueChange = (key: string, value: string | number | boolean) => {
        act.SetProp(key, value)
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-30">Folder path:</span>
                <Form property={PropertiesService.property(actionType, 'folderPath')}
                    value={folderPath}
                    onChange={(value: string) => onValueChange('folderPath', value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-30">Wait for folder:</span>
                <Form property={PropertiesService.property(actionType, 'waitForFolderTime')}
                    value={waitForFolderTime}
                    onChange={(value: number) => onValueChange('waitForFolderTime', value)}
                />
                <span className="input-group-text ms-1">ms</span>
            </div>
            <label className="form-check">
                <Form property={PropertiesService.property(actionType, 'throwException')}
                    value={throwException}
                    onChange={(value: boolean) => onValueChange('throwException', value)}
                />
                <span className="form-check-label ms-1">Throw Exception</span>
            </label>
        </>
    )
}

export default WaitForFolder