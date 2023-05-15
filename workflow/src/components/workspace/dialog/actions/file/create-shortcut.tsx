import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FileCreateShortcut,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const CreateShortcut: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as FileCreateShortcut,
        props = act.props,
        [sourceFilePath, setSourceFilePath] = useState(props.sourceFilePath),
        [destinationFilePath, setDestinationFilePath] = useState(props.destinationFilePath)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['sourceFilePath', 'destinationFilePath'].includes(updating.which)
                && action.index === selectedAction
            ) {
                resetLayout()
                updatingProperty(null)
            }
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.sourceFilePath, props.destinationFilePath])

    const resetLayout = () => {
        setSourceFilePath(props.sourceFilePath)
        setDestinationFilePath(props.destinationFilePath)
    }

    const onSourceFilePathChange = (value: string) => {
        props.sourceFilePath = value
        resetLayout()
    }

    const onDestinationFilePathChange = (value: string) => {
        props.destinationFilePath = value
        resetLayout()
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