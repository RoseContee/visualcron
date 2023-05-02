import React, { FC, ReactElement } from 'react'
import {
    //ListSort as LListSort,
    IViewProps
} from '../../../../../lib/actions'


const ListSort: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListSort