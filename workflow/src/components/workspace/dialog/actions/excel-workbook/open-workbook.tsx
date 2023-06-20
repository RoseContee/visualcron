import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ExcelWorkbookOpenWorkbook, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const OpenWorkbook: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ExcelWorkbookOpenWorkbook,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [fileName, setFileName] = useState(props.fileName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setFileName(props.fileName)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <div className="input-group">
            <span className="input-group-text me-1">File name:</span>
            <Form property={PropertiesService.property(actionType, 'fileName')}
                value={fileName}
                onChange={(value: string) => onValueChange('fileName', value)}
            />
        </div>
    )
}

export default OpenWorkbook