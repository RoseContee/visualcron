import React, { FC, ReactElement } from 'react'
import {
    //WindowsMaximizeWindow,
    IDialogProps
} from '../../../../../lib/actions'


const MaximizeWindow: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to select</span>
        </div>
    )
}

export default MaximizeWindow