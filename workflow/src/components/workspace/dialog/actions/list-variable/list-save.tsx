import React, { FC, ReactElement } from 'react'
// import { ListSave as LListSave } from '../../../../../services'
import { IDialogProps } from '../../../../../types'


const ListSave: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListSave