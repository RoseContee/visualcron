import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FileAppendFile,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const AppendFile: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as FileAppendFile,
        props = act.props,
        [filePath, setFilePath] = useState(props.filePath),
        [text, setText] = useState(props.text)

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
        act.updated = true
    }

    const onTextChange = (value: string) => {
        props.text = value
        act.updated = true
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