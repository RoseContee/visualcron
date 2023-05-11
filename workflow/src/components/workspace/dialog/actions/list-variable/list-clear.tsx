import React, { FC, ReactElement } from 'react'
import {
    //ListClear as LListClear,
    IDialogProps
} from '../../../../../lib/actions'


const ListClear: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListClear