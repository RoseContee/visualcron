import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    FolderDeleteFolder, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'

import IconVariables from '../../../../../assets/icons/variables.png'


const DeleteFolder: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as FolderDeleteFolder,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [folderPath, setFolderPath] = useState(props.folderPath),
        [recursive, setRecursive] = useState(props.recursive)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setFolderPath(props.folderPath)
        setRecursive(props.recursive)
    }

    const onValueChange = (key: string, value: string | boolean) => {
        act.SetProp(key, value)
    }

    return (
        <>
            <div className="input-group">
                <span className="input-group-text me-1">Folder path:</span>
                <Form property={PropertiesService.property(actionType, 'folderPath')}
                    value={folderPath}
                    onChange={(value: string) => onValueChange('folderPath', value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <label className="form-check">
                <Form property={PropertiesService.property(actionType, 'recursive')}
                    value={recursive}
                    onChange={(value: boolean) => onValueChange('recursive', value)}
                />
                <span className="form-check-label ms-1">Recursive</span>
            </label>
        </>
    )
}

export default DeleteFolder