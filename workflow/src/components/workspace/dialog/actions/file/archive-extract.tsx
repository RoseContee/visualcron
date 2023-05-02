import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FileArchiveExtract,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const ArchiveExtract: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as FileArchiveExtract,
        props = act.props,
        [fileToExtract, setFileToExtract] = useState(props.fileToExtract),
        [destinationFolder, setDestinationFolder] = useState(props.destinationFolder)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.fileToExtract, props.destinationFolder])

    const resetLayout = () => {
        setFileToExtract(props.fileToExtract)
        setDestinationFolder(props.destinationFolder)
    }

    const onFileToExtractChange = (value: string) => {
        props.fileToExtract = value
        act.updated = true
    }

    const onDestinationFolderChange = (value: string) => {
        props.destinationFolder = value
        act.updated = true
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-45">Source file path:</span>
                <Form property={properties.fileToExtract}
                    value={fileToExtract}
                    onChange={onFileToExtractChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-45">Destination folder path:</span>
                <Form property={properties.destinationFolder}
                    value={destinationFolder}
                    onChange={onDestinationFolderChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default ArchiveExtract