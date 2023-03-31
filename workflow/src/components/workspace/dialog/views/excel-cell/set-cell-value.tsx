import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, ExcelCellSetCellValue
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const SelectAddress: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ExcelCellSetCellValue,
        data = ctrl.data,
        [address, setAddress] = useState(data.address),
        [value, setValue] = useState(data.value)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setAddress(data.address)
        setValue(data.value)
    }

    const onAddressChange = (value: string) => {
        data.address = value
        ctrl.ForceRedering()
        resetLayout()
    }

    const onValueChange = (value: string) => {
        data.value = value
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-20">Address:</span>
                <input type="text" className="form-control"
                    value={address}
                    onChange={e => onAddressChange(e.target.value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">Value:</span>
                <input type="text" className="form-control"
                    value={value}
                    onChange={e => onValueChange(e.target.value)}
                />
            </div>
        </>
    )
}
export default SelectAddress