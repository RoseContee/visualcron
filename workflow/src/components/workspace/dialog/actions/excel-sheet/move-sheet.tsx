import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ExcelSheetMoveSheet, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const MoveSheet: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ExcelSheetMoveSheet,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [sheet, setSheet] = useState(props.sheet),
        [afterSheet, setAfterSheet] = useState(props.afterSheet)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setSheet(props.sheet)
        setAfterSheet(props.afterSheet)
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
                <span className="input-group-text w-25">Sheet:</span>
                <Form property={PropertiesService.property(actionType, 'sheet')}
                    value={sheet}
                    onChange={(value: string) => onValueChange('sheet', value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">After Sheet:</span>
                <Form property={PropertiesService.property(actionType, 'afterSheet')}
                    value={afterSheet}
                    onChange={(value: string) => onValueChange('afterSheet', value)}
                />
            </div>
        </>
    )
}

export default MoveSheet