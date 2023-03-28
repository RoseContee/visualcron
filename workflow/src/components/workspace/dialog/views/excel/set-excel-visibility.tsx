import React, { FC, ReactElement, useEffect, useState } from 'react'
import { Base } from '../../../../../lib/control'

interface Props {
    control: Base
}

const SetExcelVisibility: FC<Props> = ({ control }: Props): ReactElement => {
    const data = control.data,
        [visible, setVisible] = useState(data.visible)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setVisible(data.visible)
    }

    const onValueChange = (which: string, value: boolean) => {
        control.UpdateValue(which, value)
        resetLayout()
    }

    return (
        <label className="form-check">
            <span className="form-check-label me-1">Is visible:</span>
            <input type="checkbox" className="form-check-input"
                checked={visible}
                onChange={e => onValueChange('visible', e.target.checked)}
            />
        </label>
    )
}
export default SetExcelVisibility