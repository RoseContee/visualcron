import React, { FC, ReactElement } from 'react'
import {
    //ListSave as LListSave,
    IDialogProps
} from '../../../../../lib/actions'


const ListSave: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListSave