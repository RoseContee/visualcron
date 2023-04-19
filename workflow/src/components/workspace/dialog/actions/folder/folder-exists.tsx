import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    FolderFolderExists,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const FoldeExists: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as FolderFolderExists,
        data = act.data,
        [folderPath, setFolderPath] = useState(data.folderPath)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setFolderPath(data.folderPath)
    }

    const onFolderPathChange = (value: string) => {
        data.folderPath = value
        resetLayout()
    }

    return (
        <div className="input-group">
            <span className="input-group-text me-1">Folder path:</span>
            <input className="form-control"
                value={folderPath}
                onChange={e => onFolderPathChange(e.target.value)}
            />
            <div className="input-group-text form-button ms-1">
                <img src={IconVariables} className="icon" alt="Variables" />
            </div>
        </div>
    )
}

export default FoldeExists