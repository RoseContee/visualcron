import React, { FC, ReactElement, useEffect } from 'react'
import {
    ListSort as LListSort,
    IViewProps
} from '../../../../../lib/actions'


const ListSort: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as LListSort,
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

export default ListSort