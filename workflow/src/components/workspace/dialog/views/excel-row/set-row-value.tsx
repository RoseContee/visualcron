import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, ExcelRowSetRowValue
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const SetRowValue: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ExcelRowSetRowValue,
        data = ctrl.data,
        [row, setRow] = useState(data.row),
        [value, setValue] = useState(data.value)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setRow(data.row)
        setValue(data.value)
    }

    const onRowChange = (value: string) => {
        data.row = value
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
                <span className="input-group-text w-15">Row:</span>
                <input type="text" className="form-control"
                    value={row}
                    onChange={e => onRowChange(e.target.value)}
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
export default SetRowValue