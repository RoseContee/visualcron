import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, ExcelRowUnmergeRows
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const UnmergeRows: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ExcelRowUnmergeRows,
        data = ctrl.data,
        [row, setRow] = useState(data.row)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setRow(data.row)
    }

    const onRowChange = (value: string) => {
        data.row = value
        ctrl.ForceRedering()
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group">
                <span className="input-group-text me-1">Row:</span>
                <input type="text" className="form-control"
                    value={row}
                    onChange={e => onRowChange(e.target.value)}
                />
            </div>
        </>
    )
}
export default UnmergeRows