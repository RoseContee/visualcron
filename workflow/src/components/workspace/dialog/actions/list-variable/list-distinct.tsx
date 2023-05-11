import React, { FC, ReactElement } from 'react'
import {
    //ListDistinct as LListDistinct,
    IDialogProps
} from '../../../../../lib/actions'


const ListDistinct: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListDistinct