import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    FileArchiveCompress,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const ArchiveCompress: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as FileArchiveCompress,
        data = act.data,
        [compressedFilePath, setCompressedFilePath] = useState(data.compressedFilePath)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setCompressedFilePath(data.compressedFilePath)
    }

    const onCompressedFilePathChange = (value: string) => {
        data.compressedFilePath = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text me-1">Select:</span>
                <div className="input-group-text form-button px-1">
                    File filter
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text me-1">Compressed file path:</span>
                <input className="form-control"
                    value={compressedFilePath}
                    onChange={e => onCompressedFilePathChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default ArchiveCompress