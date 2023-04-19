import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    FolderWaitForFolder,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const WaitForFolder: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as FolderWaitForFolder,
        data = act.data,
        [folderPath, setFolderPath] = useState(data.folderPath),
        [waitForFolder, setWaitForFolder] = useState(data.waitForFolder),
        [throwException, setThrowException] = useState(data.throwException)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setFolderPath(data.folderPath)
        setWaitForFolder(data.waitForFolder)
        setThrowException(data.throwException)
    }

    const onFolderPathChange = (value: string) => {
        data.folderPath = value
        resetLayout()
    }

    const onWaitForFolderChange = (value: number) => {
        data.waitForFolder = value
        resetLayout()
    }

    const onThrowExceptionChange = (value: boolean) => {
        data.throwException = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-30">Folder path:</span>
                <input type="text" className="form-control"
                    value={folderPath}
                    onChange={e => onFolderPathChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-30">Wait for folder:</span>
                <input type="number" className="form-control"
                    value={waitForFolder}
                    onChange={e => onWaitForFolderChange(+e.target.value)}
                />
                <span className="input-group-text ms-1">ms</span>
            </div>
            <label className="form-check">
                <input type="checkbox" className="form-check-input"
                    checked={throwException}
                    onChange={e => onThrowExceptionChange(e.target.checked)}
                />
                <span className="form-check-label ms-1">Throw Exception</span>
            </label>
        </>
    )
}

export default WaitForFolder