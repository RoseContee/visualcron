import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../components/select'
import {
    Base, ExcelSheetSetPageOrientation
} from '../../../../../lib/control'
import { SHEET_ORIENTATION } from '../../../../../lib/constants'

interface Props {
    control: Base
}

const SetPageOrientation: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ExcelSheetSetPageOrientation,
        data = ctrl.data,
        [sheet, setSheet] = useState(data.sheet),
        [orientation, setOrientation] = useState(data.orientation)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setSheet(data.sheet)
        setOrientation(data.orientation)
    }

    const onSheetChange = (value: string) => {
        data.sheet = value
        ctrl.ForceRedering()
        resetLayout()
    }

    const onOrientationChange = (value: string) => {
        data.orientation = value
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
                <span className="input-group-text w-20">Orientaion:</span>
                <Select className="form-control border-0 p-0"
                    options={SHEET_ORIENTATION}
                    value={orientation}
                    onChange={onOrientationChange}
                />
            </div>
        </>
    )
}
export default SetPageOrientation