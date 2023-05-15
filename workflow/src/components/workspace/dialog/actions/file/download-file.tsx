import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FileDownloadFile,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const DownloadFile: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as FileDownloadFile,
        props = act.props,
        [url, setURL] = useState(props.url),
        [filePath, setFilePath] = useState(props.filePath)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['filePath'].includes(updating.which)
                && action.index === selectedAction
            ) {
                resetLayout()
                updatingProperty(null)
            }
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.url, props.filePath])

    const resetLayout = () => {
        setURL(props.url)
        setFilePath(props.filePath)
    }

    const onURLChange = (value: string) => {
        props.url = value
        resetLayout()
    }

    const onFilePathChange = (value: string) => {
        props.filePath = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">URL address:</span>
                <Form property={properties.url}
                    value={url}
                    onChange={onURLChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">File path:</span>
                <Form property={properties.filePath}
                    value={filePath}
                    onChange={onFilePathChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default DownloadFile