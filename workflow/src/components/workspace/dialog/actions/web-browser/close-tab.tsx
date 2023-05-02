import React, { FC, ReactElement } from 'react'
import {
    //WebBrowserCloseTab,
    IViewProps
} from '../../../../../lib/actions'


const CloseTab: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default CloseTab