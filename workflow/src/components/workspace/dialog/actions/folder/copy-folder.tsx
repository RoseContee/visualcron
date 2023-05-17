import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FolderCopyFolder,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const CopyFolder: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as FolderCopyFolder,
        props = act.props,
        [sourceFolder, setSourceFolder] = useState(props.sourceFolder),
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
        setSourceFolder(props.sourceFolder)
        setDestinationFolder(props.destinationFolder)
    }

    const onSourceFolderChange = (value: string) => {
        props.sourceFolder = value
        act.ForceRendering()
    }

    const onDestinationFolderChange = (value: string) => {
        props.destinationFolder = value
        act.ForceRendering()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Source folder:</span>
                <Form property={properties.sourceFolder}
                    value={sourceFolder}
                    onChange={onSourceFolderChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-35">Destination folder:</span>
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

export default CopyFolder