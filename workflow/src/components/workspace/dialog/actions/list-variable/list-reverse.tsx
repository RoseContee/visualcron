import React, { FC, ReactElement } from 'react'
import {
    //ListReverse as LListReverse,
    IViewProps
} from '../../../../../lib/actions'


const ListReverse: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListReverse