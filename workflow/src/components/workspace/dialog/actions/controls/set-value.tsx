import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ControlsSetValue,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const SetValue: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as ControlsSetValue,
        props = act.props,
        [value, setValue] = useState(props.value)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.value])

    const resetLayout = () => {
        setValue(props.value)
    }

    const onValueChange = (value: string) => {
        props.value = value
        act.updated = true
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select and element</span>
            </div>
            <div className="input-group">
                <span className="input-group-text me-1">Value:</span>
                <Form property={properties.value}
                    value={value}
                    onChange={onValueChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default SetValue