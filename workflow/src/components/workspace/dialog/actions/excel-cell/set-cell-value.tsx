import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelCellSetCellValue,
    IViewProps
} from '../../../../../lib/actions'


const SelectAddress: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as ExcelCellSetCellValue,
        props = act.props,
        [address, setAddress] = useState(props.address),
        [value, setValue] = useState(props.value)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.address, props.value])

    const resetLayout = () => {
        setAddress(props.address)
        setValue(props.value)
    }

    const onAddressChange = (value: string) => {
        props.address = value
        act.updated = true
        act.ForceRedering()
    }

    const onValueChange = (value: string) => {
        props.value = value
        act.updated = true
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-20">Address:</span>
                <Form property={properties.address}
                    value={address}
                    onChange={onAddressChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">Value:</span>
                <Form property={properties.value}
                    value={value}
                    onChange={onValueChange}
                />
            </div>
        </>
    )
}

export default SelectAddress