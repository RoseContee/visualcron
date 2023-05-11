import React, { FC, ReactElement } from 'react'
import {
    //ListRowClear,
    IDialogProps
} from '../../../../../lib/actions'


const RowClear: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default RowClear