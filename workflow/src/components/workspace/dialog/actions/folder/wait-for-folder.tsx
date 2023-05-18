import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FolderWaitForFolder,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const WaitForFolder: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as FolderWaitForFolder,
        props = act.props,
        [folderPath, setFolderPath] = useState(props.folderPath),
        [waitForFolderTime, setWaitForFolderTime] = useState(props.waitForFolderTime),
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
        setFolderPath(props.folderPath)
        setWaitForFolderTime(props.waitForFolderTime)
        setThrowException(props.throwException)
    }

    const onFolderPathChange = (value: string) => {
        props.folderPath = value
        act.ForceRendering()
    }

    const onWaitForFolderTimeChange = (value: number) => {
        props.waitForFolderTime = value
        act.ForceRendering()
    }

    const onThrowExceptionChange = (value: boolean) => {
        props.throwException = value
        act.ForceRendering()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-30">Folder path:</span>
                <Form property={properties.folderPath}
                    value={folderPath}
                    onChange={onFolderPathChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-30">Wait for folder:</span>
                <Form property={properties.waitForFolderTime}
                    value={waitForFolderTime}
                    onChange={onWaitForFolderTimeChange}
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

export default WaitForFolder