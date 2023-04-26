import React, { FC, ReactElement, useEffect, useState } from 'react'
import { String } from '../../../../form'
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
                <String value={source}
                    onChange={onSourceChange}
                />
            </div>
        </>
    )
}

export default UnmergeCells