import React, { FC, ReactElement } from 'react'
import {
    //WebBrowserNavigateToURL,
    IViewProps
} from '../../../../../lib/control'

const NavigateToURL: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}
export default NavigateToURL