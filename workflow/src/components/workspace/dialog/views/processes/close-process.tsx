import React, { FC, ReactElement, useEffect, useState } from 'react'
import { BaseClass } from '../../../../../lib/control'

import IconVariables from '../../../../../assets/images/icons/variables.png'

interface Props {
    control: BaseClass
}

const CloseProcess: FC<Props> = ({ control }: Props): ReactElement => {
    const data = control.data,
        [processName, setProcessName] = useState(data.processName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setProcessName(data.processName)
    }

    const onProcessNameChange = (name: string) => {
        control.UpdateValue('processName', name, true)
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