import React, { FC, ReactElement } from 'react'
import {
    //ListDuplicate as LListDuplicate,
    IDialogProps
} from '../../../../../lib/actions'


const ListDuplicate: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListDuplicate