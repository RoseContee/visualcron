import React, { FC, ReactElement } from 'react'
import {
    //WebBrowserElementExists,
    IViewProps
} from '../../../../../lib/control'

const ElementExists: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}
export default ElementExists