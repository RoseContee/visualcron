import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    KeyboardPressKey,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const PressKey: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as KeyboardPressKey,
        props = act.props,
        [keys, setKeys] = useState(props.keys),
        [isCombination, setIsCombination] = useState(props.isCombination),
        [rendering, setRendering] = useState(0)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setRendering(store.getState().actions.rendering)
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setKeys(props.keys)
        setIsCombination(props.isCombination)
    }

    const onKeysChange = (value: string) => {
        props.keys = value
        act.ForceRendering()
    }

    const onIsCombinationChange = (value: boolean) => {
        props.isCombination = value
        act.ForceRendering()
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
                <span className="form-check-label me-1">Is combination:</span>
                <Form property={properties.isCombination}
                    value={isCombination}
                    onChange={onIsCombinationChange}
                />
            </label>
        </>
    )
}

export default PressKey