import React, { FC, ReactElement } from 'react'
// import { ListColumnCreate } from '../../../../../services'
import { IDialogProps } from '../../../../../types'


const ColumnCreate: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ColumnCreate