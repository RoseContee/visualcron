import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FolderCreateFolder,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const CreateFolder: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as FolderCreateFolder,
        props = act.props,
        [folderPath, setFolderPath] = useState(props.folderPath)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['folderPath'].includes(updating.which)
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
    }, [props, props.folderPath])

    const resetLayout = () => {
        setFolderPath(props.folderPath)
    }

    const onFolderPathChange = (value: string) => {
        props.folderPath = value
        resetLayout()
    }

    return (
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
    )
}

export default CreateFolder