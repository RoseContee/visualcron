import React, { FC, ReactElement } from 'react'
import {
    //WebBrowserCloseTab,
    IViewProps
} from '../../../../../lib/control'

const CloseTab: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}
export default CloseTab