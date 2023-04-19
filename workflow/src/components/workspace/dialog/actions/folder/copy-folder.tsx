import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    FolderCopyFolder,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const CopyFolder: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as FolderCopyFolder,
        data = act.data,
        [sourceFolder, setSourceFolder] = useState(data.sourceFolder),
        [destinationFolder, setDestinationFolder] = useState(data.destinationFolder)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setSourceFolder(data.sourceFolder)
        setDestinationFolder(data.destinationFolder)
    }

    const onSourceFolderChange = (value: string) => {
        data.sourceFolder = value
        resetLayout()
    }

    const onDestinationFolderChange = (value: string) => {
        data.destinationFolder = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Source folder:</span>
                <input className="form-control"
                    value={sourceFolder}
                    onChange={e => onSourceFolderChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-35">Destination folder:</span>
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

export default CopyFolder