import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    ExcelSetFullScreenMode,
    IViewProps
} from '../../../../../lib/actions'


const SetFullScreenMode: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelSetFullScreenMode,
        data = act.data,
        [fullScreen, setFullScreen] = useState(data.fullScreen)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setFullScreen(data.fullScreen)
    }

    const onFullScreenChange = (value: boolean) => {
        data.fullScreen = value
        resetLayout()
    }

    return (
        <div>
            <label className="form-check">
                <span className="form-check-label me-1">Full screen:</span>
                <input type="checkbox" className="form-check-input"
                    checked={fullScreen}
                    onChange={e => onFullScreenChange(e.target.checked)}
                />
            </label>
        </div>
    )
}

export default SetFullScreenMode