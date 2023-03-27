import React, { FC, ReactElement, useEffect, useState } from 'react'
import { BaseClass } from '../../../../../lib/control'

import IconVariables from '../../../../../assets/icons/variables.png'

interface Props {
    control: BaseClass
}

const DeleteFolder: FC<Props> = ({ control }: Props): ReactElement => {
    const data = control.data,
        [path, setPath] = useState(data.path),
        [recursive, setRecursive] = useState(data.recursive)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setPath(data.path)
        setRecursive(data.recursive)
    }

    const onValueChange = (which: string, value: string | boolean) => {
        control.UpdateValue(which, value)
        resetLayout()
    }

    return (
        <>
            <div className="input-group">
                <span className="input-group-text me-1">Folder path:</span>
                <input className="form-control"
                    value={path}
                    onChange={e => onValueChange('path', e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <label className="form-check">
                <input type="checkbox" className="form-check-input me-1"
                    checked={recursive}
                    onChange={e => onValueChange('recursive', e.target.checked)}
                />
                <span className="form-check-label">Recursive</span>
            </label>
        </>
    )
}
export default DeleteFolder