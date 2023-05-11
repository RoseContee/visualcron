import React, { FC, ReactElement } from 'react'
import {
    //WindowsShowWindow,
    IDialogProps
} from '../../../../../lib/actions'


const ShowWindow: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to select</span>
        </div>
    )
}

export default ShowWindow