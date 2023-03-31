import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, ExcelColumnMergeColumns
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const MergeColumns: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ExcelColumnMergeColumns,
        data = ctrl.data,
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
        ctrl.ForceRedering()
        resetLayout()
    }

    const onDestinationChange = (value: string) => {
        data.destination = value
        ctrl.ForceRedering()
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