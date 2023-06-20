import React, { FC, ReactElement } from 'react'
import {
    //ListReverse as LListReverse,
    IDialogProps
} from '../../../../../lib/actions'


const ListReverse: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListReverse