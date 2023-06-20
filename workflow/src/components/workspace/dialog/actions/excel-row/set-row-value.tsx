import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ExcelRowSetRowValue, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const SetRowValue: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ExcelRowSetRowValue,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [row, setRow] = useState(props.row),
        [value, setValue] = useState(props.value)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setRow(props.row)
        setValue(props.value)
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
                <span className="input-group-text w-15">Row:</span>
                <Form property={PropertiesService.property(actionType, 'row')}
                    value={row}
                    onChange={(value: string) => onValueChange('row', value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-15">Value:</span>
                <Form property={PropertiesService.property(actionType, 'value')}
                    value={value}
                    onChange={(value: string) => onValueChange('value', value)}
                />
            </div>
        </>
    )
}

export default SetRowValue