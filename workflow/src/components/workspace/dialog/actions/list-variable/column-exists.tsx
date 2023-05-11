import React, { FC, ReactElement } from 'react'
import {
    //ListColumnExists,
    IDialogProps
} from '../../../../../lib/actions'


const ColumnExists: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ColumnExists