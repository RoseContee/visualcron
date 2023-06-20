import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ExcelWorkbookSaveCopyAsWorkbook, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const SaveCopyAsWorkbook: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ExcelWorkbookSaveCopyAsWorkbook,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [workbook, setWorkbook] = useState(props.workbook),
        [fileName, setFileName] = useState(props.fileName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setWorkbook(props.workbook)
        setFileName(props.fileName)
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
                <span className="input-group-text w-20">Workbook:</span>
                <Form property={PropertiesService.property(actionType, 'workbook')}
                    value={workbook}
                    onChange={(value: string) => onValueChange('workbook', value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">File name:</span>
                <Form property={PropertiesService.property(actionType, 'fileName')}
                    value={fileName}
                    onChange={(value: string) => onValueChange('fileName', value)}
                />
            </div>
        </>
    )
}

export default SaveCopyAsWorkbook