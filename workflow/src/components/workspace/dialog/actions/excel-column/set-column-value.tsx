import React, { FC, ReactElement, useEffect, useState } from 'react'
import { String } from '../../../../form'
import {
    ExcelColumnSetColumnValue,
    IViewProps
} from '../../../../../lib/actions'


const SetColumnValue: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelColumnSetColumnValue,
        data = act.data,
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
                <span className="input-group-text w-15">Column:</span>
                <String value={column}
                    onChange={onColumnChange}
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

export default SetColumnValue