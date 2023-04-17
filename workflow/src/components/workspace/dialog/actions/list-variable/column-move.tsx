import React, { FC, ReactElement, useEffect } from 'react'
import {
    ListColumnMove,
    IViewProps
} from '../../../../../lib/actions'


const ColumnMove: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ListColumnMove,
        data = act.data

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
    }

    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ColumnMove