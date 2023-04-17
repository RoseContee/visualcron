import React, { FC, ReactElement, useEffect } from 'react'
import {
    MouseDoubleClick,
    IViewProps
} from '../../../../../lib/actions'


const DoubleClick: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as MouseDoubleClick,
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

export default DoubleClick