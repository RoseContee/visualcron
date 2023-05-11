import React, { FC, ReactElement } from 'react'
import {
    //ListGetInfo as LListGetInfo,
    IDialogProps
} from '../../../../../lib/actions'


const ListGetInfo: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListGetInfo