import React, { FC, ReactElement } from 'react'
// import { ListReverse as LListReverse } from '../../../../../services'
import { IDialogProps } from '../../../../../types'


const ListReverse: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListReverse