import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FileArchiveExtract,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const ArchiveExtract: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as FileArchiveExtract,
        props = act.props,
        [fileToExtract, setFileToExtract] = useState(props.fileToExtract),
        [destinationFolder, setDestinationFolder] = useState(props.destinationFolder),
        [rendering, setRendering] = useState(0)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setRendering(store.getState().actions.rendering)
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setFileToExtract(props.fileToExtract)
        setDestinationFolder(props.destinationFolder)
    }

    const onFileToExtractChange = (value: string) => {
        props.fileToExtract = value
        act.ForceRendering()
    }

    const onDestinationFolderChange = (value: string) => {
        props.destinationFolder = value
        act.ForceRendering()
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