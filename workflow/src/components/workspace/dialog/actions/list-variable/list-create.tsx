import React, { FC, ReactElement } from 'react'
import {
    //ListCreate as LListCreate,
    IDialogProps
} from '../../../../../lib/actions'


const ListCreate: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {

    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListCreate