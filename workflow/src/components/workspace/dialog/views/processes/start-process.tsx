import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, ProcessesStartProcess, IProcessesStartProcessValueField
} from '../../../../../lib/control'

import IconVariables from '../../../../../assets/icons/variables.png'

interface Props {
    control: Base
}

const StartProcess: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ProcessesStartProcess,
        data = ctrl.data,
        [filename, setFilename] = useState(data.filename),
        [argument, setArgument] = useState(data.argument)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setFilename(data.filename)
        setArgument(data.argument)
    }

    const onValueChange = (which: IProcessesStartProcessValueField, value: string) => {
        ctrl.UpdateValue(which, value)
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-30">File name:</span>
                <input type="text" className="form-control"
                    value={filename}
                    onChange={e => onValueChange('filename', e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-30">Arguments:</span>
                <input type="text" className="form-control"
                    value={argument}
                    onChange={e => onValueChange('argument', e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}
export default StartProcess