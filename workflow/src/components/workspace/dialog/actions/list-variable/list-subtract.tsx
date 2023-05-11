import React, { FC, ReactElement } from 'react'
import {
    //ListSubtract as LListSubtract,
    IDialogProps
} from '../../../../../lib/actions'


const ListSubtract: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListSubtract