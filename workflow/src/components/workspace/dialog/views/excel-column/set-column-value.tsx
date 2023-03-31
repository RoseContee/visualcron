import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, ExcelColumnSetColumnValue
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const SetColumnValue: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ExcelColumnSetColumnValue,
        data = ctrl.data,
        [column, setColumn] = useState(data.column),
        [value, setValue] = useState(data.value)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setColumn(data.column)
        setValue(data.value)
    }

    const onColumnChange = (value: string) => {
        data.column = value
        ctrl.ForceRedering()
        resetLayout()
    }

    const onValueChange = (value: string) => {
        data.value = value
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-15">Column:</span>
                <input type="text" className="form-control"
                    value={column}
                    onChange={e => onColumnChange(e.target.value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-15">Value:</span>
                <input type="text" className="form-control"
                    value={value}
                    onChange={e => onValueChange(e.target.value)}
                />
            </div>
        </>
    )
}
export default SetColumnValue