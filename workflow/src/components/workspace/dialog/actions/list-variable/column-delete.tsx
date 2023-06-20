import React, { FC, ReactElement } from 'react'
import {
    //ListColumnDelete,
    IDialogProps
} from '../../../../../lib/actions'


const ColumnDelete: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ColumnDelete