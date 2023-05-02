import React, { FC, ReactElement } from 'react'
import {
    //ListSave as LListSave,
    IViewProps
} from '../../../../../lib/actions'


const ListSave: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListSave