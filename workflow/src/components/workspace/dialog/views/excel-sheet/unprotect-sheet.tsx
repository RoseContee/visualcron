import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, ExcelSheetUnprotectSheet
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const UnprotectSheet: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ExcelSheetUnprotectSheet,
        data = ctrl.data,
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
        ctrl.ForceRedering()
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
                <input type="text" className="form-control"
                    value={sheet}
                    onChange={e => onSheetChange(e.target.value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">Password:</span>
                <input type="text" className="form-control"
                    value={password}
                    onChange={e => onPasswordChange(e.target.value)}
                />
            </div>
        </>
    )
}
export default UnprotectSheet