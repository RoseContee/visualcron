import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    FileCreateShortcut,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const CreateShortcut: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as FileCreateShortcut,
        data = act.data,
        [sourceFilePath, setSourceFilePath] = useState(data.sourceFilePath),
        [destinationFilePath, setDestinationFilePath] = useState(data.destinationFilePath)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setSourceFilePath(data.sourceFilePath)
        setDestinationFilePath(data.destinationFilePath)
    }

    const onSourceFilePathChange = (value: string) => {
        data.sourceFilePath = value
        resetLayout()
    }

    const onDestinationFilePathChange = (value: string) => {
        data.destinationFilePath = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-45">Source file path:</span>
                <input className="form-control"
                    value={sourceFilePath}
                    onChange={e => onSourceFilePathChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-45">Destination folder path:</span>
                <input className="form-control"
                    value={destinationFilePath}
                    onChange={e => onDestinationFilePathChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default CreateShortcut