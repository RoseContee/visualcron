import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FolderDeleteFolder,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const DeleteFolder: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as FolderDeleteFolder,
        props = act.props,
        [folderPath, setFolderPath] = useState(props.folderPath),
        [recursive, setRecursive] = useState(props.recursive)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['folderPath', 'recursive'].includes(updating.which)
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
    }, [props, props.folderPath, props.recursive])

    const resetLayout = () => {
        setFolderPath(props.folderPath)
        setRecursive(props.recursive)
    }

    const onFolderPathChange = (value: string) => {
        props.folderPath = value
        resetLayout()
    }

    const onRecursiveChange = (value: boolean) => {
        props.recursive = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group">
                <span className="input-group-text me-1">Folder path:</span>
                <Form property={properties.folderPath}
                    value={folderPath}
                    onChange={onFolderPathChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <label className="form-check">
                <Form property={properties.recursive}
                    value={recursive}
                    onChange={onRecursiveChange}
                />
                <span className="form-check-label ms-1">Recursive</span>
            </label>
        </>
    )
}

export default DeleteFolder