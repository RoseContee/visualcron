import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelSetFullScreenMode,
    IViewProps
} from '../../../../../lib/actions'


const SetFullScreenMode: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as ExcelSetFullScreenMode,
        props = act.props,
        [fullScreen, setFullScreen] = useState(props.fullScreen)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.fullScreen])

    const resetLayout = () => {
        setFullScreen(props.fullScreen)
    }

    const onFullScreenChange = (value: boolean) => {
        props.fullScreen = value
        act.updated = true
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