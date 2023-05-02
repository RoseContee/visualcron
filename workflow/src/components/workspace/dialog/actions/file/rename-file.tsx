import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FileRenameFile,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const RenameFile: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as FileRenameFile,
        props = act.props,
        [filePath, setFilePath] = useState(props.filePath),
        [newName, setNewName] = useState(props.newName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.filePath, props.newName])

    const resetLayout = () => {
        setFilePath(props.filePath)
        setNewName(props.newName)
    }

    const onFilePathChange = (value: string) => {
        props.filePath = value
        act.updated = true
    }

    const onNewNameChange = (value: string) => {
        props.newName = value
        act.updated = true
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-20">File path:</span>
                <Form property={properties.filePath}
                    value={filePath}
                    onChange={onFilePathChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">New name:</span>
                <Form property={properties.newName}
                    value={newName}
                    onChange={onNewNameChange}
                />
            </div>
        </>
    )
}

export default RenameFile