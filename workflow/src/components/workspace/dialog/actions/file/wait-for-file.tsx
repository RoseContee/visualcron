import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    FileWaitForFile,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const WaitForFile: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as FileWaitForFile,
        data = act.data,
        [filePath, setFilePath] = useState(data.filePath),
        [waitForFile, setWaitForFile] = useState(data.waitForFile),
        [throwException, setThrowException] = useState(data.throwException)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setFilePath(data.filePath)
        setWaitForFile(data.waitForFile)
        setThrowException(data.throwException)
    }

    const onFilePathChange = (value: string) => {
        data.filePath = value
        resetLayout()
    }
    
    const onWaitForFileChange = (value: number) => {
        data.waitForFile = value
        resetLayout()
    }

    const onThrowExceptionChange = (value: boolean) => {
        data.throwException = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">File path:</span>
                <input type="text" className="form-control"
                    value={filePath}
                    onChange={e => onFilePathChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Wait for file:</span>
                <input type="number" className="form-control"
                    value={waitForFile}
                    onChange={e => onWaitForFileChange(+e.target.value)}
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

export default WaitForFile