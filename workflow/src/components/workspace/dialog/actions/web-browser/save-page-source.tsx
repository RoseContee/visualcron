import React, { FC, ReactElement } from 'react'
import {
    //WebBrowserSavePageSource,
    IDialogProps
} from '../../../../../lib/actions'


const SavePageSource: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default SavePageSource