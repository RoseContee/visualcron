import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ExcelWorkbookGetInfoWorkbook, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const GetInfoWorkbook: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ExcelWorkbookGetInfoWorkbook,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [workbook, setWorkbook] = useState(props.workbook),
        [info, setInfo] = useState(props.info),
        [variableType, setVariableType] = useState(props.variableType),
        [variableName, setVariableName] = useState(props.variableName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setWorkbook(props.workbook)
        setInfo(props.info)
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
                <span className="input-group-text w-25">Workbook:</span>
                <Form property={PropertiesService.property(actionType, 'workbook')}
                    value={workbook}
                    onChange={(value: string) => onValueChange('workbook', value)}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Info:</span>
                <Form property={PropertiesService.property(actionType, 'info')}
                    value={info}
                    onChange={(value: string) => onValueChange('info', value)}
                />
                <div className="input-group-text form-button px-1 ms-1">
                    Select
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Variable type:</span>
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

export default GetInfoWorkbook