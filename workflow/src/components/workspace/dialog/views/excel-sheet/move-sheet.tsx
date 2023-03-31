import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, ExcelSheetMoveSheet
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const MoveSheet: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ExcelSheetMoveSheet,
        data = ctrl.data,
        [sheet, setSheet] = useState(data.sheet),
        [afterSheet, setAfterSheet] = useState(data.afterSheet)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setSheet(data.sheet)
        setAfterSheet(data.afterSheet)
    }

    const onSheetChange = (value: string) => {
        data.sheet = value
        ctrl.ForceRedering()
        resetLayout()
    }

    const onAfterSheetChange = (value: string) => {
        data.afterSheet = value
        ctrl.ForceRedering()
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Sheet:</span>
                <input type="text" className="form-control"
                    value={sheet}
                    onChange={e => onSheetChange(e.target.value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">After Sheet:</span>
                <input type="text" className="form-control"
                    value={afterSheet}
                    onChange={e => onAfterSheetChange(e.target.value)}
                />
            </div>
        </>
    )
}
export default MoveSheet