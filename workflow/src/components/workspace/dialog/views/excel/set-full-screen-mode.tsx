import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    ExcelSetFullScreenMode,
    IViewProps
} from '../../../../../lib/control'

const SetFullScreenMode: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    const ctrl = control as ExcelSetFullScreenMode,
        data = ctrl.data,
        [fullscreen, setFullscreen] = useState(data.fullscreen)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setFullscreen(data.fullscreen)
    }

    const onFullscreenChange = (value: boolean) => {
        data.fullscreen = value
        resetLayout()
    }

    return (
        <div>
            <label className="form-check">
                <span className="form-check-label me-1">Full screen:</span>
                <input type="checkbox" className="form-check-input"
                    checked={fullscreen}
                    onChange={e => onFullscreenChange(e.target.checked)}
                />
            </label>
        </div>
    )
}
export default SetFullScreenMode