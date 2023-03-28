import React, { FC, ReactElement, useEffect, useState } from 'react'
import { Base } from '../../../../../lib/control'

interface Props {
    control: Base
}

const SetExcelVisibility: FC<Props> = ({ control }: Props): ReactElement => {
    const data = control.data,
        [fullscreen, setFullscreen] = useState(data.fullscreen)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setFullscreen(data.fullscreen)
    }

    const onValueChange = (which: string, value: boolean) => {
        control.UpdateValue(which, value)
        resetLayout()
    }

    return (
        <label className="form-check">
            <span className="form-check-label me-1">Full screen:</span>
            <input type="checkbox" className="form-check-input"
                checked={fullscreen}
                onChange={e => onValueChange('fullscreen', e.target.checked)}
            />
        </label>
    )
}
export default SetExcelVisibility