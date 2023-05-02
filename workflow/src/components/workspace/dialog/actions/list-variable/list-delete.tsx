import React, { FC, ReactElement } from 'react'
import {
    //ListDelete as LListDelete,
    IViewProps
} from '../../../../../lib/actions'


const ListDelete: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListDelete