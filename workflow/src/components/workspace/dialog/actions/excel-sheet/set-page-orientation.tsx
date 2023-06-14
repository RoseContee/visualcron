import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ExcelSheetSetPageOrientation, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const SetPageOrientation: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ExcelSheetSetPageOrientation,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [sheet, setSheet] = useState(props.sheet),
        [orientation, setOrientation] = useState(props.orientation)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setSheet(props.sheet)
        setOrientation(props.orientation)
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
                <span className="input-group-text w-20">Sheet:</span>
                <Form property={PropertiesService.property(actionType, 'sheet')}
                    value={sheet}
                    onChange={(value: string) => onValueChange('sheet', value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">Orientaion:</span>
                <Form property={PropertiesService.property(actionType, 'orientation')}
                    value={orientation}
                    onChange={(value: string) => onValueChange('orientation', value)}
                />
            </div>
        </>
    )
}

export default SetPageOrientation