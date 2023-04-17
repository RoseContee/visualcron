import React, { FC, ReactElement, useEffect } from 'react'
import {
    ListDelete as LListDelete,
    IViewProps
} from '../../../../../lib/actions'


const ListDelete: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as LListDelete,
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

export default ListDelete