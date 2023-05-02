import React, { FC, ReactElement } from 'react'
import {
    //ListGetInfo as LListGetInfo,
    IViewProps
} from '../../../../../lib/actions'


const ListGetInfo: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListGetInfo