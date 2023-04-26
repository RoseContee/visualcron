import React, { FC, ReactElement, useEffect, useState } from 'react'
import { Checkbox } from '../../../../form'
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
                <Checkbox checked={fullScreen}
                    onChange={onFullScreenChange}
                />
            </label>
        </div>
    )
}

export default SetFullScreenMode