import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FileCreateShortcut,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const CreateShortcut: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as FileCreateShortcut,
        props = act.props,
        [sourceFilePath, setSourceFilePath] = useState(props.sourceFilePath),
        [destinationFilePath, setDestinationFilePath] = useState(props.destinationFilePath),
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
        setDestinationFilePath(props.destinationFilePath)
    }

    const onSourceFilePathChange = (value: string) => {
        props.sourceFilePath = value
        act.ForceRendering()
    }

    const onDestinationFilePathChange = (value: string) => {
        props.destinationFilePath = value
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
                <Form property={properties.destinationFilePath}
                    value={destinationFilePath}
                    onChange={onDestinationFilePathChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default CreateShortcut