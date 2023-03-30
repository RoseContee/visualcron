import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, ProcessesCloseProcess, IProcessesCloseProcessValueField
} from '../../../../../lib/control'

import IconVariables from '../../../../../assets/icons/variables.png'

interface Props {
    control: Base
}

const CloseProcess: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ProcessesCloseProcess,
        data = ctrl.data,
        [processName, setProcessName] = useState(data.processName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setProcessName(data.processName)
    }

    const onValueChange = (which: IProcessesCloseProcessValueField, value: string) => {
        ctrl.UpdateValue(which, value)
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
                    onChange={e => onValueChange('processName', e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}
export default CloseProcess