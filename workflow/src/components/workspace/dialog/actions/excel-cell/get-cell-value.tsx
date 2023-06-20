import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ExcelCellGetCellValue, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const GetCellValue: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ExcelCellGetCellValue,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [address, setAddress] = useState(props.address),
        [variableType, setVariableType] = useState(props.variableType),
        [variableName, setVariableName] = useState(props.variableName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setAddress(props.address)
        setVariableType(props.variableType)
        setVariableName(props.variableName)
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
                <span className="input-group-text w-25">Address:</span>
                <Form property={PropertiesService.property(actionType, 'address')}
                    value={address}
                    onChange={(value: string) => onValueChange('address', value)}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Variable Type:</span>
                <Form property={PropertiesService.property(actionType, 'variableType')}
                    value={variableType}
                    onChange={(value: string) => onValueChange('variableType', value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">Variable:</span>
                <Form property={PropertiesService.property(actionType, 'variableName')}
                    value={variableName}
                    onChange={(value: string) => onValueChange('variableName', value)}
                />
            </div>
        </>
    )
}

export default GetCellValue