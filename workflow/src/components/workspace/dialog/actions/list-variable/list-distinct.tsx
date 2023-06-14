import React, { FC, ReactElement } from 'react'
// import { ListDistinct as LListDistinct } from '../../../../../services'
import { IDialogProps } from '../../../../../types'


const ListDistinct: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListDistinct