import React, { FC, ReactElement } from 'react'
// import { ListUpdate as LListUpdate } from '../../../../../services'
import { IDialogProps } from '../../../../../types'


const ListUpdate: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListUpdate