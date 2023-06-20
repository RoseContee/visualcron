import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    VariablesSetVariable, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const SetVariable: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as VariablesSetVariable,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [variable, setVariable] = useState(props.variable),
        [value, setValue] = useState(props.value)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setVariable(props.variable)
        setValue(props.value)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-20">Variable:</span>
                <Form property={PropertiesService.property(actionType, 'variable')}
                    value={variable}
                    onChange={(value: string) => onValueChange('variable', value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">Value:</span>
                <Form property={PropertiesService.property(actionType, 'value')}
                    value={value}
                    onChange={(value: string) => onValueChange('value', value)}
                />
            </div>
        </>
    )
}

export default SetVariable