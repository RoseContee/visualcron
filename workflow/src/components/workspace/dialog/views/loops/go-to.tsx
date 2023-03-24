import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../components/select'
import { BaseClass } from '../../../../../lib/control'

interface Props {
    control: BaseClass
}

const GoTo: FC<Props> = ({ control }: Props): ReactElement => {
    const data = control.data,
        [label, setLabel] = useState(data.label)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setLabel(data.label)
    }

    const onLabelChange = (value: string) => {
        control.UpdateValue('label', value)
        resetLayout()
    }

    return (
        <div className="input-group">
            <span className="input-group-text pe-1">Label:</span>
            <Select className="form-control border-0 p-0"
                options={[]}
                value={label}
                onChange={(value: string) => onLabelChange(value)}
            />
        </div>
    )
}
export default GoTo