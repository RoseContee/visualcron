import React, { FC, ReactElement } from 'react'
import {
    //WindowsCloseWindow,
    IDialogProps
} from '../../../../../lib/actions'


const CloseWindow: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to select</span>
        </div>
    )
}

export default CloseWindow