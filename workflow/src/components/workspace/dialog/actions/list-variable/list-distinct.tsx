import React, { FC, ReactElement } from 'react'
import {
    //ListDistinct as LListDistinct,
    IViewProps
} from '../../../../../lib/actions'


const ListDistinct: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListDistinct