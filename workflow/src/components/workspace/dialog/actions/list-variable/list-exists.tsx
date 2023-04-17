import React, { FC, ReactElement, useEffect } from 'react'
import {
    ListExists as LListExists,
    IViewProps
} from '../../../../../lib/actions'


const ListExists: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as LListExists,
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

export default ListExists