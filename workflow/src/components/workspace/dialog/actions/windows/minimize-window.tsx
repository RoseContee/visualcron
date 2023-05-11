import React, { FC, ReactElement } from 'react'
import {
    //WindowsMinimizeWindow,
    IDialogProps
} from '../../../../../lib/actions'


const MinimizeWindow: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to select</span>
        </div>
    )
}

export default MinimizeWindow