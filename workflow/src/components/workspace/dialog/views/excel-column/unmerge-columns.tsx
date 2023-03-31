import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, ExcelColumnUnmergeColumns
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const UnmergeColumns: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ExcelColumnUnmergeColumns,
        data = ctrl.data,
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
        ctrl.ForceRedering()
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
export default UnmergeColumns