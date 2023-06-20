import React, { FC, ReactElement } from 'react'
// import { ListMerge as LListMerge } from '../../../../../services'
import { IDialogProps } from '../../../../../types'


const ListMerge: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListMerge