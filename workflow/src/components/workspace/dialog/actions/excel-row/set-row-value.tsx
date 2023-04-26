import React, { FC, ReactElement, useEffect, useState } from 'react'
import { String } from '../../../../form'
import {
    ExcelRowSetRowValue,
    IViewProps
} from '../../../../../lib/actions'


const SetRowValue: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelRowSetRowValue,
        data = act.data,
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
        act.ForceRedering()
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
                <String value={row}
                    onChange={onRowChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-15">Value:</span>
                <String value={value}
                    onChange={onValueChange}
                />
            </div>
        </>
    )
}

export default SetRowValue