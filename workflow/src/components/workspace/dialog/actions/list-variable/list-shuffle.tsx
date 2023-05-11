import React, { FC, ReactElement } from 'react'
import {
    //ListShuffle as LListShuffle,
    IDialogProps
} from '../../../../../lib/actions'


const ListShuffle: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListShuffle