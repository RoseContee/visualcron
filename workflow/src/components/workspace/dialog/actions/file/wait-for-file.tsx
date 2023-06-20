import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FileWaitForFile,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const WaitForFile: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as FileWaitForFile,
        props = act.props,
        [filePath, setFilePath] = useState(props.filePath),
        [waitForFileTime, setWaitForFileTime] = useState(props.waitForFileTime),
        [throwException, setThrowException] = useState(props.throwException),
        [rendering, setRendering] = useState(0)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setRendering(store.getState().actions.rendering)
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setFilePath(props.filePath)
        setWaitForFileTime(props.waitForFileTime)
        setThrowException(props.throwException)
    }

    const onFilePathChange = (value: string) => {
        props.filePath = value
        act.ForceRendering()
    }
    
    const onWaitForFileTimeChange = (value: number) => {
        props.waitForFileTime = value
        act.ForceRendering()
    }

    const onThrowExceptionChange = (value: boolean) => {
        props.throwException = value
        act.ForceRendering()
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
                <Form property={properties.waitForFileTime}
                    value={waitForFileTime}
                    onChange={onWaitForFileTimeChange}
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