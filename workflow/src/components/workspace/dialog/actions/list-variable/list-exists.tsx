import React, { FC, ReactElement } from 'react'
// import { ListExists as LListExists } from '../../../../../services'
import { IDialogProps } from '../../../../../types'


const ListExists: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListExists