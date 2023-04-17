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
        [source, setSource] = useState(data.source),
        [destination, setDestination] = useState(data.destination)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setSource(data.source)
        setDestination(data.destination)
    }

    const onSourceChange = (value: string) => {
        data.source = value
        act.ForceRedering()
        resetLayout()
    }

    const onDestinationChange = (value: string) => {
        data.destination = value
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
                    value={source}
                    onChange={e => onSourceChange(e.target.value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">Destination:</span>
                <input type="text" className="form-control"
                    value={destination}
                    onChange={e => onDestinationChange(e.target.value)}
                />
            </div>
        </>
    )
}

export default MergeColumns