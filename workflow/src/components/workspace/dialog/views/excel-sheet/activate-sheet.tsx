import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, ExcelSheetActivateSheet
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const ActivateSheet: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ExcelSheetActivateSheet,
        data = ctrl.data,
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
        ctrl.ForceRedering()
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group">
                <span className="input-group-text me-1">Sheet:</span>
                <input type="text" className="form-control"
                    value={sheet}
                    onChange={e => onSheetChange(e.target.value)}
                />
            </div>
        </>
    )
}
export default ActivateSheet