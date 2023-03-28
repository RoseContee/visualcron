import React, { FC, ReactElement, useEffect, useState } from 'react'
import { Base } from '../../../../../lib/control'

interface Props {
    control: Base
}

const SetDisplayAlerts: FC<Props> = ({ control }: Props): ReactElement => {
    const data = control.data,
        [displayAlerts, setDisplayAlerts] = useState(data.displayAlerts)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setDisplayAlerts(data.displayAlerts)
    }

    const onValueChange = (which: string, value: boolean) => {
        control.UpdateValue(which, value)
        resetLayout()
    }

    return (
        <label className="form-check">
            <span className="form-check-label me-1">Display alerts:</span>
            <input type="checkbox" className="form-check-input"
                checked={displayAlerts}
                onChange={e => onValueChange('displayAlerts', e.target.checked)}
            />
        </label>
    )
}
export default SetDisplayAlerts