import React, { FC, ReactElement } from 'react'
import {
    //ListClear as LListClear,
    IViewProps
} from '../../../../../lib/actions'


const ListClear: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListClear