import React, { FC, ReactElement } from 'react'
import {
    //ControlsInvoke,
    IDialogProps
} from '../../../../../lib/actions'


const Invoke: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to select and element</span>
        </div>
    )
}

export default Invoke