import React, { FC, ReactElement } from 'react'
import {
    //ListColumnRename,
    IDialogProps
} from '../../../../../lib/actions'


const ColumnRename: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ColumnRename