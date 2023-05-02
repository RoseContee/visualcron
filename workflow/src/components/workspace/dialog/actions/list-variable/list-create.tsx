import React, { FC, ReactElement } from 'react'
import {
    //ListCreate as LListCreate,
    IViewProps
} from '../../../../../lib/actions'


const ListCreate: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {

    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListCreate