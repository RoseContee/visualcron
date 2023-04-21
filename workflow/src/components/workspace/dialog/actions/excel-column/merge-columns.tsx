import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    ExcelColumnMergeColumns,
    IViewProps
} from '../../../../../lib/actions'


const MergeColumns: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelColumnMergeColumns,
        data = act.data,
        [sourceColumn, setSourceColumn] = useState(data.sourceColumn),
        [destColumn, setDestColumn] = useState(data.destColumn)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setSourceColumn(data.sourceColumn)
        setDestColumn(data.destColumn)
    }

    const onSourceColumnChange = (value: string) => {
        data.sourceColumn = value
        act.ForceRedering()
        resetLayout()
    }

    const onDestColumnChange = (value: string) => {
        data.destColumn = value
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
                    value={sourceColumn}
                    onChange={e => onSourceColumnChange(e.target.value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">Destination:</span>
                <input type="text" className="form-control"
                    value={destColumn}
                    onChange={e => onDestColumnChange(e.target.value)}
                />
            </div>
        </>
    )
}

export default MergeColumns