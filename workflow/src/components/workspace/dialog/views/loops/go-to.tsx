import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../components/select'
import {
    Base, LoopsGoTo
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

    const onLabelChange = (value: string) => {
        data.label = value
        resetLayout()
    }

    return (
        <div className="input-group">
            <span className="input-group-text me-1">Label:</span>
            <Select className="form-control border-0 p-0"
                options={[]}
                value={label}
                onChange={onLabelChange}
            />
        </div>
    )
}
export default GoTo