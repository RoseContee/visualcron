import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    FileAppendFile,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const AppendFile: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as FileAppendFile,
        data = act.data,
        [filePath, setFilePath] = useState(data.filePath),
        [text, setText] = useState(data.text)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setFilePath(data.filePath)
        setText(data.text)
    }

    const onFilePathChange = (value: string) => {
        data.filePath = value
        resetLayout()
    }

    const onTextChange = (value: string) => {
        data.text = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-20">File path:</span>
                <input className="form-control"
                    value={filePath}
                    onChange={e => onFilePathChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">Text:</span>
                <input className="form-control"
                    value={text}
                    onChange={e => onTextChange(e.target.value)}
                />
            </div>
        </>
    )
}

export default AppendFile