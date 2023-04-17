import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    ExcelColumnDeleteColumn,
    IViewProps
} from '../../../../../lib/actions'


const DelectColumn: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelColumnDeleteColumn,
        data = act.data,
        [column, setColumn] = useState(data.column)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setColumn(data.column)
    }

    const onColumnChange = (value: string) => {
        data.column = value
        act.ForceRedering()
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group">
                <span className="input-group-text me-1">Column:</span>
                <input type="text" className="form-control"
                    value={column}
                    onChange={e => onColumnChange(e.target.value)}
                />
            </div>
        </>
    )
}

export default DelectColumn