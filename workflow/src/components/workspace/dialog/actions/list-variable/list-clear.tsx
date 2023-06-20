import React, { FC, ReactElement } from 'react'
// import { ListClear as LListClear } from '../../../../../services'
import { IDialogProps } from '../../../../../types'


const ListClear: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListClear