import React, { FC, ReactElement } from 'react'
import {
    //ListMerge as LListMerge,
    IDialogProps
} from '../../../../../lib/actions'


const ListMerge: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListMerge