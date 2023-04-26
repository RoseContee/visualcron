import React, { FC, ReactElement, useEffect, useState } from 'react'
import { String } from '../../../../form'
import {
    ExcelSheetUnprotectSheet,
    IViewProps
} from '../../../../../lib/actions'


const UnprotectSheet: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelSheetUnprotectSheet,
        data = act.data,
        [sheet, setSheet] = useState(data.sheet),
        [password, setPassword] = useState(data.password)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setSheet(data.sheet)
        setPassword(data.password)
    }

    const onSheetChange = (value: string) => {
        data.sheet = value
        act.ForceRedering()
        resetLayout()
    }

    const onPasswordChange = (value: string) => {
        data.password = value
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-20">Sheet:</span>
                <String value={sheet}
                    onChange={onSheetChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">Password:</span>
                <String value={password}
                    onChange={onPasswordChange}
                />
            </div>
        </>
    )
}

export default UnprotectSheet