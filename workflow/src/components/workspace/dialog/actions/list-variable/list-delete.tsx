import React, { FC, ReactElement } from 'react'
// import { ListDelete as LListDelete } from '../../../../../services'
import { IDialogProps } from '../../../../../types'


const ListDelete: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListDelete