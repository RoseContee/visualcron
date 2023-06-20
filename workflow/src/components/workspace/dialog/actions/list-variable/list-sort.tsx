import React, { FC, ReactElement } from 'react'
import {
    //ListSort as LListSort,
    IDialogProps
} from '../../../../../lib/actions'


const ListSort: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListSort