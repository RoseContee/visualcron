import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    ExcelSheetCopySheet,
    IViewProps
} from '../../../../../lib/actions'


const CopySheet: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelSheetCopySheet,
        data = act.data,
        [sourceSheet, setSourceSheet] = useState(data.sourceSheet),
        [destSheet, setDestSheet] = useState(data.destSheet)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setSourceSheet(data.sourceSheet)
        setDestSheet(data.destSheet)
    }

    const onSourceSheetChange = (value: string) => {
        data.sourceSheet = value
        act.ForceRedering()
        resetLayout()
    }

    const onDestSheetChange = (value: string) => {
        data.destSheet = value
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
                    value={sourceSheet}
                    onChange={e => onSourceSheetChange(e.target.value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">Destination:</span>
                <input type="text" className="form-control"
                    value={destSheet}
                    onChange={e => onDestSheetChange(e.target.value)}
                />
            </div>
        </>
    )
}

export default CopySheet