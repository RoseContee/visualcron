import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    FolderRenameFolder, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'

import IconVariables from '../../../../../assets/icons/variables.png'


const RenameFolder: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as FolderRenameFolder,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [folderPath, setFolderPath] = useState(props.folderPath),
        [newName, setNewName] = useState(props.newName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setFolderPath(props.folderPath)
        setNewName(props.newName)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Folder path:</span>
                <Form property={PropertiesService.property(actionType, 'folderPath')}
                    value={folderPath}
                    onChange={(value: string) => onValueChange('folderPath', value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">New name:</span>
                <Form property={PropertiesService.property(actionType, 'newName')}
                    value={newName}
                    onChange={(value: string) => onValueChange('newName', value)}
                />
            </div>
        </>
    )
}

export default RenameFolder