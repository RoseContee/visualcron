import React, { FC, ReactElement } from 'react'
import {
    //ControlsExpandCollapse,
    IDialogProps
} from '../../../../../lib/actions'


const ExpandCollapse: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to select and element</span>
        </div>
    )
}

export default ExpandCollapse