import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ExcelSetExcelInteractivity, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const SetExcelInteractivity: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ExcelSetExcelInteractivity,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [isInteractive, setIsInteractive] = useState(props.isInteractive)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setIsInteractive(props.isInteractive)
    }

    const onValueChange = (key: string, value: boolean) => {
        act.SetProp(key, value)
    }

    return (
        <div>
            <label className="form-check">
                <span className="form-check-label me-1">Is interactive:</span>
                <Form property={PropertiesService.property(actionType, 'isInteractive')}
                    value={isInteractive}
                    onChange={(value: boolean) => onValueChange('isInteractive', value)}
                />
            </label>
        </div>
    )
}

export default SetExcelInteractivity