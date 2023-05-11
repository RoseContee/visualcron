import React, { FC, ReactElement } from 'react'
import {
    //MouseMouseMove,
    IDialogProps
} from '../../../../../lib/actions'


const MouseMove: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to select and element</span>
        </div>
    )
}

export default MouseMove