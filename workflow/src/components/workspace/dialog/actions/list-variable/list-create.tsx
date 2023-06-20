import React, { FC, ReactElement } from 'react'
// import { ListCreate as LListCreate } from '../../../../../services'
import { IDialogProps } from '../../../../../types'


const ListCreate: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {

    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListCreate