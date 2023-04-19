import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    FolderRenameFolder,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const RenameFolder: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as FolderRenameFolder,
        data = act.data,
        [folderPath, setFolderPath] = useState(data.folderPath),
        [newName, setNewName] = useState(data.newName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setFolderPath(data.folderPath)
        setNewName(data.newName)
    }

    const onFolderPathChange = (value: string) => {
        data.folderPath = value
        resetLayout()
    }

    const onNewNameChange = (value: string) => {
        data.newName = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Folder path:</span>
                <input className="form-control"
                    value={folderPath}
                    onChange={e => onFolderPathChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">New name:</span>
                <input className="form-control"
                    value={newName}
                    onChange={e => onNewNameChange(e.target.value)}
                />
            </div>
        </>
    )
}

export default RenameFolder