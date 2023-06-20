import React, { FC, ReactElement } from 'react'
import {
    //MouseDoubleClick,
    IDialogProps
} from '../../../../../lib/actions'


const DoubleClick: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to select and element</span>
        </div>
    )
}

export default DoubleClick