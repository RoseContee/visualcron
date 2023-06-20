import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import { ClipboardSetClipboard, PropertiesService } from '../../../../../services'
import { IActionType, IDialogProps } from '../../../../../types'


const SetClipboard: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ClipboardSetClipboard,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [value, setValue] = useState(props.value)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setValue(act.GetProp('value'))
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <div className="input-group">
            <span className="input-group-text me-1">Value:</span>
            <Form property={PropertiesService.property(actionType, 'value')}
                value={value}
                onChange={(value: string) => onValueChange('value', value)}
            />
        </div>
    )
}

export default SetClipboard