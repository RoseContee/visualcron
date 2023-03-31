import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, FileRenameFile
} from '../../../../../lib/control'

import IconVariables from '../../../../../assets/icons/variables.png'

interface Props {
    control: Base
}

const RenameFile: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as FileRenameFile,
        data = ctrl.data,
        [path, setPath] = useState(data.path),
        [newName, setNewName] = useState(data.newName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setPath(data.path)
        setNewName(data.newName)
    }

    const onPathChange = (value: string) => {
        data.path = value
        resetLayout()
    }

    const onNewNameChange = (value: string) => {
        data.newName = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-20">File path:</span>
                <input className="form-control"
                    value={path}
                    onChange={e => onPathChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">New name:</span>
                <input className="form-control"
                    value={newName}
                    onChange={e => onNewNameChange(e.target.value)}
                />
            </div>
        </>
    )
}
export default RenameFile