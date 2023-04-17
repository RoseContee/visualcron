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
        [source, setSource] = useState(data.source),
        [destination, setDestination] = useState(data.destination)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setSource(data.source)
        setDestination(data.destination)
    }

    const onSourceChange = (value: string) => {
        data.source = value
        resetLayout()
    }

    const onDestinationChange = (value: string) => {
        data.destination = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Source folder:</span>
                <input className="form-control"
                    value={source}
                    onChange={e => onSourceChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-35">Destination folder:</span>
                <input className="form-control"
                    value={destination}
                    onChange={e => onDestinationChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default CopyFolder