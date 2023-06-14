import React, { FC, ReactElement } from 'react'
// import { ListSubtract as LListSubtract } from '../../../../../services'
import { IDialogProps } from '../../../../../types'


const ListSubtract: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListSubtract