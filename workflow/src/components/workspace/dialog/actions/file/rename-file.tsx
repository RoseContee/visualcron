import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    FileRenameFile, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'

import IconVariables from '../../../../../assets/icons/variables.png'


const RenameFile: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as FileRenameFile,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [filePath, setFilePath] = useState(props.filePath),
        [newName, setNewName] = useState(props.newName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setFilePath(props.filePath)
        setNewName(props.newName)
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
                <span className="input-group-text w-20">New name:</span>
                <Form property={PropertiesService.property(actionType, 'newName')}
                    value={newName}
                    onChange={(value: string) => onValueChange('newName', value)}
                />
            </div>
        </>
    )
}

export default RenameFile