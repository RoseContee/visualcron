import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    ExcelCellUnmergeCells,
    IViewProps
} from '../../../../../lib/actions'


const UnmergeCells: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelCellUnmergeCells,
        data = act.data,
        [source, setSource] = useState(data.source)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setSource(data.source)
    }

    const onSourceChange = (value: string) => {
        data.source = value
        act.ForceRedering()
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group">
                <span className="input-group-text me-1">Source:</span>
                <input type="text" className="form-control"
                    value={source}
                    onChange={e => onSourceChange(e.target.value)}
                />
            </div>
        </>
    )
}

export default UnmergeCells