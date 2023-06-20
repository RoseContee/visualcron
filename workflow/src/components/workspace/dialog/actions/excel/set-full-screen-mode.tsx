import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ExcelSetFullScreenMode, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const SetFullScreenMode: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ExcelSetFullScreenMode,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [fullScreen, setFullScreen] = useState(props.fullScreen)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setFullScreen(props.fullScreen)
    }

    const onValueChange = (key: string, value: boolean) => {
        act.SetProp(key, value)
    }

    return (
        <div>
            <label className="form-check">
                <span className="form-check-label me-1">Full screen:</span>
                <Form property={PropertiesService.property(actionType, 'fullScreen')}
                    value={fullScreen}
                    onChange={(value: boolean) => onValueChange('fullScreen', value)}
                />
            </label>
        </div>
    )
}

export default SetFullScreenMode