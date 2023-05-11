import React, { FC, ReactElement } from 'react'
import {
    //ListSetValue as LListSetValue,
    IDialogProps
} from '../../../../../lib/actions'


const ListSetValue: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListSetValue