import React, { FC, ReactElement } from 'react'
// import { ListSetValue as LListSetValue } from '../../../../../services'
import { IDialogProps } from '../../../../../types'


const ListSetValue: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListSetValue