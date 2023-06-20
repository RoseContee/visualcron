import React, { FC, ReactElement } from 'react'
// import { ListRename as LListRename } from '../../../../../services'
import { IDialogProps } from '../../../../../types'


const ListRename: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListRename