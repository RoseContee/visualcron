import React, { FC, ReactElement, useEffect, useState } from 'react'
import { String } from '../../../../form'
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
                <String value={sourceRow}
                    onChange={onSourceRowChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">Destination:</span>
                <String value={destRow}
                    onChange={onDestRowChange}
                />
            </div>
        </>
    )
}

export default MergeRows