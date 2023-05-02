import React, { FC, ReactElement } from 'react'
import {
    //ListExists as LListExists,
    IViewProps
} from '../../../../../lib/actions'


const ListExists: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListExists