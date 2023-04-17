import React, { FC, ReactElement, useEffect } from 'react'
import {
    ListCreate as LListCreate,
    IViewProps
} from '../../../../../lib/actions'


const ListCreate: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as LListCreate,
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

export default ListCreate