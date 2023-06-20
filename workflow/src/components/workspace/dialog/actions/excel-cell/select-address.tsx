import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ExcelCellSelectAddress, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const SelectAddress: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ExcelCellSelectAddress,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [address, setAddress] = useState(props.address)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setAddress(props.address)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group">
                <span className="input-group-text me-1">Address:</span>
                <Form property={PropertiesService.property(actionType, 'address')}
                    value={address}
                    onChange={(value: string) => onValueChange('address', value)}
                />
            </div>
        </>
    )
}

export default SelectAddress