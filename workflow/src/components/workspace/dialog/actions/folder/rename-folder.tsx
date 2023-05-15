import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FolderRenameFolder,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const RenameFolder: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as FolderRenameFolder,
        props = act.props,
        [folderPath, setFolderPath] = useState(props.folderPath),
        [newName, setNewName] = useState(props.newName)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['folderPath', 'newName'].includes(updating.which)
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
    }, [props, props.folderPath, props.newName])

    const resetLayout = () => {
        setFolderPath(props.folderPath)
        setNewName(props.newName)
    }

    const onFolderPathChange = (value: string) => {
        props.folderPath = value
        resetLayout()
    }

    const onNewNameChange = (value: string) => {
        props.newName = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Folder path:</span>
                <Form property={properties.folderPath}
                    value={folderPath}
                    onChange={onFolderPathChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">New name:</span>
                <Form property={properties.newName}
                    value={newName}
                    onChange={onNewNameChange}
                />
            </div>
        </>
    )
}

export default RenameFolder