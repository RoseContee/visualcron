import React, { FC, ReactElement } from 'react'
import {
    //ListRowUpdate,
    IDialogProps
} from '../../../../../lib/actions'


const RowUpdate: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default RowUpdate