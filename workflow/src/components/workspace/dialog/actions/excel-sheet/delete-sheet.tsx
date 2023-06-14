import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ExcelSheetDeleteSheet, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const DeleteSheet: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ExcelSheetDeleteSheet,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [sheet, setSheet] = useState(props.sheet)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setSheet(props.sheet)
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
                <span className="input-group-text me-1">Sheet:</span>
                <Form property={PropertiesService.property(actionType, 'sheet')}
                    value={sheet}
                    onChange={(value: string) => onValueChange('sheet', value)}
                />
            </div>
        </>
    )
}

export default DeleteSheet