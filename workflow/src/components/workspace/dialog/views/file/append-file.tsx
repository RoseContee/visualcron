import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, FileAppendFile, IFileAppendFileValueField
} from '../../../../../lib/control'

import IconVariables from '../../../../../assets/icons/variables.png'

interface Props {
    control: Base
}

const AppendFile: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as FileAppendFile,
        data = ctrl.data,
        [path, setPath] = useState(data.path),
        [text, setText] = useState(data.text)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setPath(data.path)
        setText(data.text)
    }

    const onValueChange = (which: IFileAppendFileValueField, value: string) => {
        ctrl.UpdateValue(which, value)
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-20">File path:</span>
                <input className="form-control"
                    value={path}
                    onChange={e => onValueChange('path', e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">Text:</span>
                <input className="form-control"
                    value={text}
                    onChange={e => onValueChange('text', e.target.value)}
                />
            </div>
        </>
    )
}
export default AppendFile