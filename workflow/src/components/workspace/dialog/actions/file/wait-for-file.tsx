import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FileWaitForFile,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const WaitForFile: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as FileWaitForFile,
        props = act.props,
        [filePath, setFilePath] = useState(props.filePath),
        [waitForFile, setWaitForFile] = useState(props.waitForFile),
        [throwException, setThrowException] = useState(props.throwException)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.filePath, props.waitForFile, props.throwException])

    const resetLayout = () => {
        setFilePath(props.filePath)
        setWaitForFile(props.waitForFile)
        setThrowException(props.throwException)
    }

    const onFilePathChange = (value: string) => {
        props.filePath = value
        act.updated = true
    }
    
    const onWaitForFileChange = (value: number) => {
        props.waitForFile = value
        act.updated = true
    }

    const onThrowExceptionChange = (value: boolean) => {
        props.throwException = value
        act.updated = true
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">File path:</span>
                <Form property={properties.filePath}
                    value={filePath}
                    onChange={onFilePathChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Wait for file:</span>
                <Form property={properties.waitForFile}
                    value={waitForFile}
                    onChange={onWaitForFileChange}
                />
                <span className="input-group-text ms-1">ms</span>
            </div>
            <label className="form-check">
                <Form property={properties.throwException}
                    value={throwException}
                    onChange={onThrowExceptionChange}
                />
                <span className="form-check-label ms-1">Throw Exception</span>
            </label>
        </>
    )
}

export default WaitForFile