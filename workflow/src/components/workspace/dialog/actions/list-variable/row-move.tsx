import React, { FC, ReactElement } from 'react'
import {
    //ListRowMove,
    IDialogProps
} from '../../../../../lib/actions'


const RowMove: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default RowMove