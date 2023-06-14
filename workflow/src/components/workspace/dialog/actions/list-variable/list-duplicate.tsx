import React, { FC, ReactElement } from 'react'
// import { ListDuplicate as LListDuplicate } from '../../../../../services'
import { IDialogProps } from '../../../../../types'


const ListDuplicate: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListDuplicate