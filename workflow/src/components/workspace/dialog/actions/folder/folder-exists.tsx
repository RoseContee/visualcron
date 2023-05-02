import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FolderFolderExists,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const FoldeExists: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as FolderFolderExists,
        props = act.props,
        [folderPath, setFolderPath] = useState(props.folderPath)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.folderPath])

    const resetLayout = () => {
        setFolderPath(props.folderPath)
    }

    const onFolderPathChange = (value: string) => {
        props.folderPath = value
        act.updated = true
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

export default FoldeExists