import React, { FC, ReactElement, useEffect, useState } from 'react'
import { String } from '../../../../form'
import {
    ExcelCellSelectAddress,
    IViewProps
} from '../../../../../lib/actions'


const SelectAddress: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelCellSelectAddress,
        data = act.data,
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
        act.ForceRedering()
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group">
                <span className="input-group-text me-1">Address:</span>
                <String value={address}
                    onChange={onAddressChange}
                />
            </div>
        </>
    )
}

export default SelectAddress