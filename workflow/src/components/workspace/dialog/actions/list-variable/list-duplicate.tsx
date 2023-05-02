import React, { FC, ReactElement } from 'react'
import {
    //ListDuplicate as LListDuplicate,
    IViewProps
} from '../../../../../lib/actions'


const ListDuplicate: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListDuplicate