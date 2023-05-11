import React, { FC, ReactElement } from 'react'
import {
    //WindowsHideWindow,
    IDialogProps
} from '../../../../../lib/actions'


const HideWindow: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to select</span>
        </div>
    )
}

export default HideWindow