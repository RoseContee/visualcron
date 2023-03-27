import React, { FC, ReactElement, useEffect, useState } from 'react'
import { BaseClass } from '../../../../../lib/control'

import IconVariables from '../../../../../assets/icons/variables.png'

interface Props {
    control: BaseClass
}

const DownloadFile: FC<Props> = ({ control }: Props): ReactElement => {
    const data = control.data,
        [url, setURL] = useState(data.url),
        [path, setPath] = useState(data.path)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setURL(data.url)
        setPath(data.path)
    }

    const onValueChange = (which: string, value: string) => {
        control.UpdateValue(which, value)
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">URL address:</span>
                <input className="form-control"
                    value={url}
                    onChange={e => onValueChange('url', e.target.value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">File path:</span>
                <input className="form-control"
                    value={path}
                    onChange={e => onValueChange('path', e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}
export default DownloadFile