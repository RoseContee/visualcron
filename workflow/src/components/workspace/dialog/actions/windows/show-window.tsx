import React, { FC, ReactElement, useEffect } from 'react'
import {
    WindowsShowWindow,
    IViewProps
} from '../../../../../lib/actions'


const ShowWindow: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as WindowsShowWindow,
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

export default ShowWindow