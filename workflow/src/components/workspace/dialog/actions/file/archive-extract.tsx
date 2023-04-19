import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    FileArchiveExtract,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const ArchiveExtract: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as FileArchiveExtract,
        data = act.data,
        [fileToExtract, setFileToExtract] = useState(data.fileToExtract),
        [destinationFolder, setDestinationFolder] = useState(data.destinationFolder)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setFileToExtract(data.fileToExtract)
        setDestinationFolder(data.destinationFolder)
    }

    const onFileToExtractChange = (value: string) => {
        data.fileToExtract = value
        resetLayout()
    }

    const onDestinationFolderChange = (value: string) => {
        data.destinationFolder = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-45">Source file path:</span>
                <input className="form-control"
                    value={fileToExtract}
                    onChange={e => onFileToExtractChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-45">Destination folder path:</span>
                <input className="form-control"
                    value={destinationFolder}
                    onChange={e => onDestinationFolderChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default ArchiveExtract