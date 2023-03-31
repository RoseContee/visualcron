import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, ExcelCellActivateCell
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const ActivateCell: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ExcelCellActivateCell,
        data = ctrl.data,
        [address, setAddress] = useState(data.address)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setAddress(data.address)
    }

    const onAddressChange = (value: string) => {
        data.address = value
        ctrl.ForceRedering()
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group">
                <span className="input-group-text me-1">Address:</span>
                <input type="text" className="form-control"
                    value={address}
                    onChange={e => onAddressChange(e.target.value)}
                />
            </div>
        </>
    )
}
export default ActivateCell