import React, { FC, ReactElement, useEffect } from 'react'
import {
    ControlsInvoke,
    IViewProps
} from '../../../../../lib/actions'


const Invoke: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ControlsInvoke,
        data = act.data

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
    }

    return (
        <div className="text-center">
            <span className="text-link">Click to select and element</span>
        </div>
    )
}

export default Invoke