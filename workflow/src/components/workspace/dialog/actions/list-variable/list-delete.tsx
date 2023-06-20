import React, { FC, ReactElement } from 'react'
import {
    //ListDelete as LListDelete,
    IDialogProps
} from '../../../../../lib/actions'


const ListDelete: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListDelete