import React, { FC, ReactElement } from 'react'
import {
    //WebBrowserWaitElement,
    IViewProps
} from '../../../../../lib/actions'


const WaitElement: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default WaitElement