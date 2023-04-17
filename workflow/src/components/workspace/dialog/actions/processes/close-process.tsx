import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    ProcessesCloseProcess,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const CloseProcess: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ProcessesCloseProcess,
        data = act.data,
        [processName, setProcessName] = useState(data.processName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setProcessName(data.processName)
    }

    const onProcessNameChange = (value: string) => {
        data.processName = value
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select</span>
            </div>
            <div className="input-group">
                <span className="input-group-text w-30">File name:</span>
                <input type="text" className="form-control"
                    value={processName}
                    onChange={e => onProcessNameChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default CloseProcess