import React, { FC, ReactElement } from 'react'
// import { ListShuffle as LListShuffle } from '../../../../../services'
import { IDialogProps } from '../../../../../types'


const ListShuffle: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListShuffle