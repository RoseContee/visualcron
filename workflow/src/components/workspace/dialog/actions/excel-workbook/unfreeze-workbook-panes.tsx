import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ExcelWorkbookUnfreezeWorkbookPanes, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const UnfreezeWorkbookPanes: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ExcelWorkbookUnfreezeWorkbookPanes,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [workbook, setWorkbook] = useState(props.workbook)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setWorkbook(props.workbook)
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
                <span className="input-group-text me-1">Workbook:</span>
                <Form property={PropertiesService.property(actionType, 'workbook')}
                    value={workbook}
                    onChange={(value: string) => onValueChange('workbook', value)}
                />
            </div>
        </>
    )
}

export default UnfreezeWorkbookPanes