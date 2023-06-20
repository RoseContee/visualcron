import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ExcelSheetUnprotectSheet, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const UnprotectSheet: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ExcelSheetUnprotectSheet,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [sheet, setSheet] = useState(props.sheet),
        [password, setPassword] = useState(props.password)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setSheet(props.sheet)
        setPassword(props.password)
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
                <span className="input-group-text w-20">Password:</span>
                <Form property={PropertiesService.property(actionType, 'password')}
                    value={password}
                    onChange={(value: string) => onValueChange('password', value)}
                />
            </div>
        </>
    )
}

export default UnprotectSheet