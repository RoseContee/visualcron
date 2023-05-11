import React, { FC, ReactElement } from 'react'
import {
    //WebBrowserSelectText,
    IDialogProps
} from '../../../../../lib/actions'


const SelectText: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default SelectText