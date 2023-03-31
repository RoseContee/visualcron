import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, FolderDeleteFolder
} from '../../../../../lib/control'

import IconVariables from '../../../../../assets/icons/variables.png'

interface Props {
    control: Base
}

const DeleteFolder: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as FolderDeleteFolder,
        data = ctrl.data,
        [path, setPath] = useState(data.path),
        [recursive, setRecursive] = useState(data.recursive)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setPath(data.path)
        setRecursive(data.recursive)
    }

    const onPathChange = (value: string) => {
        data.path = value
        resetLayout()
    }

    const onRecursiveChange = (value: boolean) => {
        data.recursive = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group">
                <span className="input-group-text me-1">Folder path:</span>
                <input className="form-control"
                    value={path}
                    onChange={e => onPathChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <label className="form-check">
                <input type="checkbox" className="form-check-input"
                    checked={recursive}
                    onChange={e => onRecursiveChange(e.target.checked)}
                />
                <span className="form-check-label ms-1">Recursive</span>
            </label>
        </>
    )
}
export default DeleteFolder