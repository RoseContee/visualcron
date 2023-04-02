import React, { FC, ReactElement } from 'react'
import {
    //WebBrowserNewTab,
    IViewProps
} from '../../../../../lib/control'

const NewTab: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}
export default NewTab