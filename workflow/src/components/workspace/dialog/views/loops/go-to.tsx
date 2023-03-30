import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../components/select'
import {
    Base, LoopsGoTo, ILoopsGoToValueField
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const GoTo: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as LoopsGoTo,
        data = ctrl.data,
        [label, setLabel] = useState(data.label)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setLabel(data.label)
    }

    const onValueChange = (which: ILoopsGoToValueField, value: string) => {
        ctrl.UpdateValue(which, value)
        resetLayout()
    }

    return (
        <div className="input-group">
            <span className="input-group-text pe-1">Label:</span>
            <Select className="form-control border-0 p-0"
                options={[]}
                value={label}
                onChange={(value: string) => onValueChange('label', value)}
            />
        </div>
    )
}
export default GoTo