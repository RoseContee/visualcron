import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FileArchiveCompress,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const ArchiveCompress: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as FileArchiveCompress,
        props = act.props,
        [compressedFilePath, setCompressedFilePath] = useState(props.compressedFilePath)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.compressedFilePath])

    const resetLayout = () => {
        setCompressedFilePath(props.compressedFilePath)
    }

    const onCompressedFilePathChange = (value: string) => {
        props.compressedFilePath = value
        act.updated = true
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
                <Form property={properties.compressedFilePath}
                    value={compressedFilePath}
                    onChange={onCompressedFilePathChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default ArchiveCompress