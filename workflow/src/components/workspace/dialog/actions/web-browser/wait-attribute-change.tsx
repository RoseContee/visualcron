import React, { FC, ReactElement } from 'react'
import {
    //WebBrowserWaitAttributeChange,
    IViewProps
} from '../../../../../lib/actions'


const WaitAttributeChange: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default WaitAttributeChange