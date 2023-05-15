import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FolderWaitForFolder,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const WaitForFolder: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as FolderWaitForFolder,
        props = act.props,
        [folderPath, setFolderPath] = useState(props.folderPath),
        [waitForFolder, setWaitForFolder] = useState(props.waitForFolder),
        [throwException, setThrowException] = useState(props.throwException)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['folderPath', 'waitForFolder', 'throwException'].includes(updating.which)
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
    }, [
        props, props.folderPath, props.waitForFolder,
        props.throwException
    ])

    const resetLayout = () => {
        setFolderPath(props.folderPath)
        setWaitForFolder(props.waitForFolder)
        setThrowException(props.throwException)
    }

    const onFolderPathChange = (value: string) => {
        props.folderPath = value
        resetLayout()
    }

    const onWaitForFolderChange = (value: number) => {
        props.waitForFolder = value
        resetLayout()
    }

    const onThrowExceptionChange = (value: boolean) => {
        props.throwException = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-30">Folder path:</span>
                <Form property={properties.folderPath}
                    value={folderPath}
                    onChange={onFolderPathChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-30">Wait for folder:</span>
                <Form property={properties.waitForFolder}
                    value={waitForFolder}
                    onChange={onWaitForFolderChange}
                />
                <span className="input-group-text ms-1">ms</span>
            </div>
            <label className="form-check">
                <Form property={properties.throwException}
                    value={throwException}
                    onChange={onThrowExceptionChange}
                />
                <span className="form-check-label ms-1">Throw Exception</span>
            </label>
        </>
    )
}

export default WaitForFolder