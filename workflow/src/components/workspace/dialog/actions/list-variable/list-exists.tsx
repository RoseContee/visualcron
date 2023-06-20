import React, { FC, ReactElement } from 'react'
import {
    //ListExists as LListExists,
    IDialogProps
} from '../../../../../lib/actions'


const ListExists: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListExists