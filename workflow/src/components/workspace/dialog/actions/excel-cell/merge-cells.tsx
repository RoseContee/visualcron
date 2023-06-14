import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ExcelCellMergeCells, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const MergeCells: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ExcelCellMergeCells,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [sourceAddress, setSourceAddress] = useState(props.sourceAddress),
        [destAddress, setDestAddress] = useState(props.destAddress)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setSourceAddress(props.sourceAddress)
        setDestAddress(props.destAddress)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Source:</span>
                <Form property={PropertiesService.property(actionType, 'sourceAddress')}
                    value={sourceAddress}
                    onChange={(value: string) => onValueChange('sourceAddress', value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">Destination:</span>
                <Form property={PropertiesService.property(actionType, 'destAddress')}
                    value={destAddress}
                    onChange={(value: string) => onValueChange('destAddress', value)}
                />
            </div>
        </>
    )
}

export default MergeCells