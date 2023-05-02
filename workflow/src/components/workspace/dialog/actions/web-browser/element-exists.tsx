import React, { FC, ReactElement } from 'react'
import {
    //WebBrowserElementExists,
    IViewProps
} from '../../../../../lib/actions'


const ElementExists: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ElementExists