import React, { FC, ReactElement, useEffect } from 'react'
import {
    ListSave as LListSave,
    IViewProps
} from '../../../../../lib/actions'


const ListSave: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as LListSave,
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

export default ListSave