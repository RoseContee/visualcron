import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    FileRenameFile,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const RenameFile: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as FileRenameFile,
        data = act.data,
        [filePath, setFilePath] = useState(data.filePath),
        [newName, setNewName] = useState(data.newName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setFilePath(data.filePath)
        setNewName(data.newName)
    }

    const onFilePathChange = (value: string) => {
        data.filePath = value
        resetLayout()
    }

    const onNewNameChange = (value: string) => {
        data.newName = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-20">File path:</span>
                <input className="form-control"
                    value={filePath}
                    onChange={e => onFilePathChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">New name:</span>
                <input className="form-control"
                    value={newName}
                    onChange={e => onNewNameChange(e.target.value)}
                />
            </div>
        </>
    )
}

export default RenameFile