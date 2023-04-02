import React, { FC, ReactElement } from 'react'
import {
    //WebBrowserWaitAttributeChange,
    IViewProps
} from '../../../../../lib/control'

const WaitAttributeChange: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}
export default WaitAttributeChange