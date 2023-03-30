import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, ControlsSetValue, IControlsSetValueValueField
} from '../../../../../lib/control'

import IconVariables from '../../../../../assets/icons/variables.png'

interface Props {
    control: Base
}

const SetValue: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ControlsSetValue,
        data = ctrl.data,
        [value, setValue] = useState(data.value)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setValue(data.value)
    }

    const onValueChange = (which: IControlsSetValueValueField, value: string) => {
        ctrl.UpdateValue(which, value)
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select and element</span>
            </div>
            <div className="input-group">
                <span className="input-group-text me-1">Value:</span>
                <input type="text" className="form-control"
                    value={value}
                    onChange={e => onValueChange('value', e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}
export default SetValue