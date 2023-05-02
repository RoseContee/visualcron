import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FileDeleteFile,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const DeleteFile: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as FileDeleteFile,
        props = act.props,
        [filePath, setFilePath] = useState(props.filePath)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.filePath])

    const resetLayout = () => {
        setFilePath(props.filePath)
    }

    const onFilePathChange = (value: string) => {
        props.filePath = value
        act.updated = true
    }

    return (
        <div className="input-group">
            <span className="input-group-text me-1">File path:</span>
            <Form property={properties.filePath}
                value={filePath}
                onChange={onFilePathChange}
            />
            <div className="input-group-text form-button ms-1">
                <img src={IconVariables} className="icon" alt="Variables" />
            </div>
        </div>
    )
}

export default DeleteFile