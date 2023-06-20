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
        [sourceFilePath, setSourceFilePath] = useState(props.sourceFilePath),
        [destinationFolderPath, setDestinationFolderPath] = useState(props.destinationFolderPath),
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
        setSourceFilePath(props.sourceFilePath)
        setDestinationFolderPath(props.destinationFolderPath)
    }

    const onSourceFilePathChange = (value: string) => {
        props.sourceFilePath = value
        act.ForceRendering()
    }

    const onDestinationFolderPathChange = (value: string) => {
        props.destinationFolderPath = value
        act.ForceRendering()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-45">Source file path:</span>
                <Form property={properties.sourceFilePath}
                    value={sourceFilePath}
                    onChange={onSourceFilePathChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-45">Destination folder path:</span>
                <Form property={properties.destinationFolderPath}
                    value={destinationFolderPath}
                    onChange={onDestinationFolderPathChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default ArchiveExtract