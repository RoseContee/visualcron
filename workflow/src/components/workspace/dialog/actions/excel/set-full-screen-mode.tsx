import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelSetFullScreenMode,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const SetFullScreenMode: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelSetFullScreenMode,
        props = act.props,
        [fullScreen, setFullScreen] = useState(props.fullScreen),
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
        setFullScreen(props.fullScreen)
    }

    const onFullScreenChange = (value: boolean) => {
        props.fullScreen = value
        act.ForceRendering()
    }

    return (
        <div>
            <label className="form-check">
                <span className="form-check-label me-1">Full screen:</span>
                <Form property={properties.fullScreen}
                    value={fullScreen}
                    onChange={onFullScreenChange}
                />
            </label>
        </div>
    )
}

export default SetFullScreenMode