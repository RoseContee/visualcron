import React, { FC, ReactElement, useEffect, useState } from 'react'
import { String } from '../../../../form'
import {
    ExcelSheetMoveSheet,
    IViewProps
} from '../../../../../lib/actions'


const MoveSheet: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelSheetMoveSheet,
        data = act.data,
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
        act.ForceRedering()
        resetLayout()
    }

    const onAfterSheetChange = (value: string) => {
        data.afterSheet = value
        act.ForceRedering()
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Sheet:</span>
                <String value={sheet}
                    onChange={onSheetChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">After Sheet:</span>
                <String value={afterSheet}
                    onChange={onAfterSheetChange}
                />
            </div>
        </>
    )
}

export default MoveSheet