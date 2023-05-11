import React, { FC, ReactElement } from 'react'
import {
    //WebBrowserCloseTab,
    IDialogProps
} from '../../../../../lib/actions'


const CloseTab: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default CloseTab