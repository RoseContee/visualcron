import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    FolderDeleteFolder,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const DeleteFolder: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as FolderDeleteFolder,
        data = act.data,
        [folderPath, setFolderPath] = useState(data.folderPath),
        [recursive, setRecursive] = useState(data.recursive)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setFolderPath(data.folderPath)
        setRecursive(data.recursive)
    }

    const onFolderPathChange = (value: string) => {
        data.folderPath = value
        resetLayout()
    }

    const onRecursiveChange = (value: boolean) => {
        data.recursive = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group">
                <span className="input-group-text me-1">Folder path:</span>
                <input className="form-control"
                    value={folderPath}
                    onChange={e => onFolderPathChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <label className="form-check">
                <input type="checkbox" className="form-check-input"
                    checked={recursive}
                    onChange={e => onRecursiveChange(e.target.checked)}
                />
                <span className="form-check-label ms-1">Recursive</span>
            </label>
        </>
    )
}

export default DeleteFolder