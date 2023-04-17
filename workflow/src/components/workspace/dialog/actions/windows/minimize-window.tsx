import React, { FC, ReactElement, useEffect } from 'react'
import {
    WindowsMinimizeWindow,
    IViewProps
} from '../../../../../lib/actions'


const MinimizeWindow: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as WindowsMinimizeWindow,
        data = act.data

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
    }

    return (
        <div className="text-center">
            <span className="text-link">Click to select</span>
        </div>
    )
}

export default MinimizeWindow