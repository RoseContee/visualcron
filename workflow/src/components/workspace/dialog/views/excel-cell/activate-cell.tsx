import React, { FC, ReactElement, useEffect, useState } from 'react'
import { Base } from '../../../../../lib/control'


interface Props {
    control: Base
}

const ActivateCell: FC<Props> = ({ control }: Props): ReactElement => {
    const data = control.data,
        [address, setAddress] = useState(data.address)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setAddress(data.address)
    }

    const onValueChange = (which: string, value: string) => {
        control.UpdateValue(which, value)
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select excel element</span>
            </div>
            <div className="input-group">
                <span className="input-group-text me-1">Address:</span>
                <input type="text" className="form-control"
                    value={address}
                    onChange={e => onValueChange('address', e.target.value)}
                />
            </div>
        </>
    )
}
export default ActivateCell