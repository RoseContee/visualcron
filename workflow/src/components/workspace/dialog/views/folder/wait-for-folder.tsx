import React, { FC, ReactElement, useEffect, useState } from 'react'
import { BaseClass } from '../../../../../lib/control'

import IconVariables from '../../../../../assets/icons/variables.png'

interface Props {
    control: BaseClass
}

const WaitForFolder: FC<Props> = ({ control }: Props): ReactElement => {
    const data = control.data,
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

    const onValueChange = (which: string, value: string | number | boolean) => {
        control.UpdateValue(which, value)
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-30">Folder path:</span>
                <input type="text" className="form-control"
                    value={path}
                    onChange={e => onValueChange('path', e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-30">Wait for folder:</span>
                <input type="number" className="form-control"
                    value={wait}
                    onChange={e => onValueChange('wait', e.target.value)}
                />
                <span className="input-group-text ms-1">ms</span>
            </div>
            <label className="form-check">
                <input type="checkbox" className="form-check-input me-1"
                    checked={throwException}
                    onChange={e => onValueChange('throwException', e.target.checked)}
                />
                <span className="form-check-label">Throw Exception</span>
            </label>
        </>
    )
}
export default WaitForFolder