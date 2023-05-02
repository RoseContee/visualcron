import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FileMoveFile,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const MoveFile: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as FileMoveFile,
        props = act.props,
        [sourceFilePath, setSourceFilePath] = useState(props.sourceFilePath),
        [destinationFilePath, setDestinationFilePath] = useState(props.destinationFilePath)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.sourceFilePath, props.destinationFilePath])

    const resetLayout = () => {
        setSourceFilePath(props.sourceFilePath)
        setDestinationFilePath(props.destinationFilePath)
    }

    const onSourceFilePathChange = (value: string) => {
        props.sourceFilePath = value
        act.updated = true
    }

    const onDestinationFilePathChange = (value: string) => {
        props.destinationFilePath = value
        act.updated = true
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-40">Source file path:</span>
                <Form property={properties.sourceFilePath}
                    value={sourceFilePath}
                    onChange={onSourceFilePathChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-40">Destination file path:</span>
                <Form property={properties.destinationFilePath}
                    value={destinationFilePath}
                    onChange={onDestinationFilePathChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default MoveFile