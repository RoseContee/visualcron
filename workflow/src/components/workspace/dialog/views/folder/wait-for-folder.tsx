import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, FolderWaitForFolder
} from '../../../../../lib/control'

import IconVariables from '../../../../../assets/icons/variables.png'

interface Props {
    control: Base
}

const WaitForFolder: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as FolderWaitForFolder,
        data = ctrl.data,
        [path, setPath] = useState(data.path),
        [wait, setWait] = useState(data.wait),
        [throwException, setThrowException] = useState(data.throwException)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setPath(data.path)
        setWait(data.wait)
        setThrowException(data.throwException)
    }

    const onPathChange = (value: string) => {
        data.path = value
        resetLayout()
    }

    const onWaitChange = (value: number) => {
        data.wait = value
        resetLayout()
    }

    const onThrowExceptionChange = (value: boolean) => {
        data.throwException = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-30">Folder path:</span>
                <input type="text" className="form-control"
                    value={path}
                    onChange={e => onPathChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-30">Wait for folder:</span>
                <input type="number" className="form-control"
                    value={wait}
                    onChange={e => onWaitChange(+e.target.value)}
                />
                <span className="input-group-text ms-1">ms</span>
            </div>
            <label className="form-check">
                <input type="checkbox" className="form-check-input"
                    checked={throwException}
                    onChange={e => onThrowExceptionChange(e.target.checked)}
                />
                <span className="form-check-label ms-1">Throw Exception</span>
            </label>
        </>
    )
}
export default WaitForFolder