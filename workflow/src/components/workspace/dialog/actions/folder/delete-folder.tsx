import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FolderDeleteFolder,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const DeleteFolder: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as FolderDeleteFolder,
        props = act.props,
        [folderPath, setFolderPath] = useState(props.folderPath),
        [recursive, setRecursive] = useState(props.recursive)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.folderPath, props.recursive])

    const resetLayout = () => {
        setFolderPath(props.folderPath)
        setRecursive(props.recursive)
    }

    const onFolderPathChange = (value: string) => {
        props.folderPath = value
        act.updated = true
    }

    const onRecursiveChange = (value: boolean) => {
        props.recursive = value
        act.updated = true
    }

    return (
        <>
            <div className="input-group">
                <span className="input-group-text me-1">Folder path:</span>
                <Form property={properties.folderPath}
                    value={folderPath}
                    onChange={onFolderPathChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <label className="form-check">
                <Form property={properties.recursive}
                    value={recursive}
                    onChange={onRecursiveChange}
                />
                <span className="form-check-label ms-1">Recursive</span>
            </label>
        </>
    )
}

export default DeleteFolder