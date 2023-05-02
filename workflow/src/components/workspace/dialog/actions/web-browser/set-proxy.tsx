import React, { FC, ReactElement } from 'react'
import {
    //WebBrowserSetProxy,
    IViewProps
} from '../../../../../lib/actions'


const SetProxy: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default SetProxy