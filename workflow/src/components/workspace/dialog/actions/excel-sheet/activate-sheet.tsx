import React, { FC, ReactElement, useEffect, useState } from 'react'
import { String } from '../../../../form'
import {
    ExcelSheetActivateSheet,
    IViewProps
} from '../../../../../lib/actions'


const ActivateSheet: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelSheetActivateSheet,
        data = act.data,
        [sheet, setSheet] = useState(data.sheet)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setSheet(data.sheet)
    }

    const onSheetChange = (value: string) => {
        data.sheet = value
        act.ForceRedering()
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group">
                <span className="input-group-text me-1">Sheet:</span>
                <String value={sheet}
                    onChange={onSheetChange}
                />
            </div>
        </>
    )
}

export default ActivateSheet