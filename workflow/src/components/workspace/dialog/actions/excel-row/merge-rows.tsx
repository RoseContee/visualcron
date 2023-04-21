import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    ExcelRowMergeRows,
    IViewProps
} from '../../../../../lib/actions'


const MergeRows: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelRowMergeRows,
        data = act.data,
        [sourceRow, setSourceRow] = useState(data.sourceRow),
        [destRow, setDestRow] = useState(data.destRow)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setSourceRow(data.sourceRow)
        setDestRow(data.destRow)
    }

    const onSourceRowChange = (value: string) => {
        data.sourceRow = value
        act.ForceRedering()
        resetLayout()
    }

    const onDestRowChange = (value: string) => {
        data.destRow = value
        act.ForceRedering()
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Source:</span>
                <input type="text" className="form-control"
                    value={sourceRow}
                    onChange={e => onSourceRowChange(e.target.value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">Destination:</span>
                <input type="text" className="form-control"
                    value={destRow}
                    onChange={e => onDestRowChange(e.target.value)}
                />
            </div>
        </>
    )
}

export default MergeRows