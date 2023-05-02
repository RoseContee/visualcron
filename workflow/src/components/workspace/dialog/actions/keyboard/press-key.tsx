import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    KeyboardPressKey,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const PressKey: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as KeyboardPressKey,
        props = act.props,
        [keys, setKeys] = useState(props.keys),
        [conbination, setConbination] = useState(props.conbination)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.keys, props.conbination])

    const resetLayout = () => {
        setKeys(props.keys)
        setConbination(props.conbination)
    }

    const onKeysChange = (value: string) => {
        props.keys = value
        act.updated = true
    }

    const onConbinationChange = (value: boolean) => {
        props.conbination = value
        act.updated = true
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-10">Keys:</span>
                <Form property={properties.keys}
                    value={keys}
                    onChange={onKeysChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <label className="form-check">
                <span className="form-check-label me-1">Is conbination:</span>
                <Form property={properties.conbination}
                    value={conbination}
                    onChange={onConbinationChange}
                />
            </label>
        </>
    )
}

export default PressKey