import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ExcelSetExcelVisibility, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const SetExcelVisibility: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ExcelSetExcelVisibility,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [isVisible, setIsVisible] = useState(props.isVisible)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setIsVisible(props.isVisible)
    }

    const onValueChange = (key: string, value: boolean) => {
        act.SetProp(key, value)
    }

    return (
        <div>
            <label className="form-check">
                <span className="form-check-label me-1">Is visible:</span>
                <Form property={PropertiesService.property(actionType, 'isVisible')}
                    value={isVisible}
                    onChange={(value: boolean) => onValueChange('isVisible', value)}
                />
            </label>
        </div>
    )
}

export default SetExcelVisibility