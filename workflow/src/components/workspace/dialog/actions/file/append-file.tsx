import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FileAppendFile,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const AppendFile: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as FileAppendFile,
        props = act.props,
        [filePath, setFilePath] = useState(props.filePath),
        [text, setText] = useState(props.text)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['filePath', 'text'].includes(updating.which)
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
    }, [props, props.filePath, props.text])

    const resetLayout = () => {
        setFilePath(props.filePath)
        setText(props.text)
    }

    const onFilePathChange = (value: string) => {
        props.filePath = value
        resetLayout()
    }

    const onTextChange = (value: string) => {
        props.text = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-20">File path:</span>
                <Form property={properties.filePath}
                    value={filePath}
                    onChange={onFilePathChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">Text:</span>
                <Form property={properties.text}
                    value={text}
                    onChange={onTextChange}
                />
            </div>
        </>
    )
}

export default AppendFile