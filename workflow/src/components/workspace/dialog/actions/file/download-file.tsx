import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    FileDownloadFile,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const DownloadFile: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as FileDownloadFile,
        data = act.data,
        [url, setURL] = useState(data.url),
        [filePath, setFilePath] = useState(data.filePath)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setURL(data.url)
        setFilePath(data.filePath)
    }

    const onURLChange = (value: string) => {
        data.url = value
        resetLayout()
    }

    const onFilePathChange = (value: string) => {
        data.filePath = value
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">URL address:</span>
                <input className="form-control"
                    value={url}
                    onChange={e => onURLChange(e.target.value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">File path:</span>
                <input className="form-control"
                    value={filePath}
                    onChange={e => onFilePathChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default DownloadFile