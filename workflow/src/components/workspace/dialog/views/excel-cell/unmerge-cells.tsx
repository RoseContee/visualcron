import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, ExcelCellUnmergeCells
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const UnmergeCells: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ExcelCellUnmergeCells,
        data = ctrl.data,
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
        ctrl.ForceRedering()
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