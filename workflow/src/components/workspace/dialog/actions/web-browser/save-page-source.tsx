import React, { FC, ReactElement } from 'react'
import {
    //WebBrowserSavePageSource,
    IViewProps
} from '../../../../../lib/actions'


const SavePageSource: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default SavePageSource