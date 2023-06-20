import React, { FC, ReactElement } from 'react'
import {
    //WebBrowserCheckElement,
    IDialogProps
} from '../../../../../lib/actions'


const CheckElement: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default CheckElement