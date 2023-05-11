import React, { FC, ReactElement } from 'react'
import {
    //ListRename as LListRename,
    IDialogProps
} from '../../../../../lib/actions'


const ListRename: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListRename