import React, { FC, ReactElement, useEffect } from 'react'
import {
    ControlsExpandCollapse,
    IViewProps
} from '../../../../../lib/actions'


const ExpandCollapse: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ControlsExpandCollapse,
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

export default ExpandCollapse