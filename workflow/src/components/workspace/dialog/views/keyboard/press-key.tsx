import React, { FC, ReactElement, useEffect, useState } from 'react'
import { BaseClass } from '../../../../../lib/control'

import IconVariables from '../../../../../assets/icons/variables.png'

interface Props {
    control: BaseClass
}

const PressKey: FC<Props> = ({ control }: Props): ReactElement => {
    const data = control.data,
        [keys, setKeys] = useState(data.keys),
        [conbination, setConbination] = useState(data.conbination)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setKeys(data.keys)
        setConbination(data.conbination)
    }

    const onValueChange = (which: string, value: string | boolean) => {
        control.UpdateValue(which, value)
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-10">Keys:</span>
                <input type="text" className="form-control"
                    value={keys}
                    onChange={e => onValueChange('keys', e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <label className="form-check">
                <span className="form-check-label me-1">Is conbination:</span>
                <input type="checkbox" className="form-check-input me-1"
                    checked={conbination}
                    onChange={e => onValueChange('conbination', e.target.checked)}
                />
            </label>
        </>
    )
}
export default PressKey