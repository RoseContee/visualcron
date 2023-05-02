import React, { FC, ReactElement } from 'react'
import {
    //ListShuffle as LListShuffle,
    IViewProps
} from '../../../../../lib/actions'


const ListShuffle: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListShuffle