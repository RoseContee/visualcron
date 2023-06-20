import React, { FC, ReactElement } from 'react'
import {
    //ListColumnMove,
    IDialogProps
} from '../../../../../lib/actions'


const ColumnMove: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ColumnMove