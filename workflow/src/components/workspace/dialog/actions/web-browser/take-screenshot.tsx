import React, { FC, ReactElement } from 'react'
import {
    //WebBrowserTakeScreenshot,
    IViewProps
} from '../../../../../lib/actions'


const TakeScreenshot: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default TakeScreenshot