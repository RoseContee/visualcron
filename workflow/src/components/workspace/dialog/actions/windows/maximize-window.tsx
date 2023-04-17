import React, { FC, ReactElement, useEffect } from 'react'
import {
    WindowsMaximizeWindow,
    IViewProps
} from '../../../../../lib/actions'


const MaximizeWindow: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as WindowsMaximizeWindow,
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

export default MaximizeWindow