import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    FileDeleteFile,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const DeleteFile: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as FileDeleteFile,
        data = act.data,
        [filePath, setFilePath] = useState(data.filePath)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setFilePath(data.filePath)
    }

    const onFilePathChange = (value: string) => {
        data.filePath = value
        resetLayout()
    }

    return (
        <div className="input-group">
            <span className="input-group-text me-1">File path:</span>
            <input className="form-control"
                value={filePath}
                onChange={e => onFilePathChange(e.target.value)}
            />
            <div className="input-group-text form-button ms-1">
                <img src={IconVariables} className="icon" alt="Variables" />
            </div>
        </div>
    )
}

export default DeleteFile