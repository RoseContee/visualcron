import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    KeyboardPressKey, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'

import IconVariables from '../../../../../assets/icons/variables.png'


const PressKey: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as KeyboardPressKey,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [keys, setKeys] = useState(props.keys),
        [isCombination, setIsCombination] = useState(props.isCombination)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setKeys(props.keys)
        setIsCombination(props.isCombination)
    }

    const onValueChange = (key: string, value: string | boolean) => {
        act.SetProp(key, value)
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-10">Keys:</span>
                <Form property={PropertiesService.property(actionType, 'keys')}
                    value={keys}
                    onChange={(value: string) => onValueChange('keys', value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <label className="form-check">
                <span className="form-check-label me-1">Is combination:</span>
                <Form property={PropertiesService.property(actionType, 'isCombination')}
                    value={isCombination}
                    onChange={(value: boolean) => onValueChange('isCombination', value)}
                />
            </label>
        </>
    )
}

export default PressKey