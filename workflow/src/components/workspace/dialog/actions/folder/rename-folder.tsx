import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FolderRenameFolder,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const RenameFolder: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as FolderRenameFolder,
        props = act.props,
        [folderPath, setFolderPath] = useState(props.folderPath),
        [newName, setNewName] = useState(props.newName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.folderPath, props.newName])

    const resetLayout = () => {
        setFolderPath(props.folderPath)
        setNewName(props.newName)
    }

    const onFolderPathChange = (value: string) => {
        props.folderPath = value
        act.updated = true
    }

    const onNewNameChange = (value: string) => {
        props.newName = value
        act.updated = true
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Folder path:</span>
                <Form property={properties.folderPath}
                    value={folderPath}
                    onChange={onFolderPathChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">New name:</span>
                <Form property={properties.newName}
                    value={newName}
                    onChange={onNewNameChange}
                />
            </div>
        </>
    )
}

export default RenameFolder