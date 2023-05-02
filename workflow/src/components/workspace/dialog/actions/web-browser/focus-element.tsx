import React, { FC, ReactElement } from 'react'
import {
    //WebBrowserFocusElement,
    IViewProps
} from '../../../../../lib/actions'


const FocusElement: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default FocusElement