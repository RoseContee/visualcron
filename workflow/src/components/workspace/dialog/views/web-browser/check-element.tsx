import React, { FC, ReactElement } from 'react'
import {
    //WebBrowserCheckElement,
    IViewProps
} from '../../../../../lib/control'

const CheckElement: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}
export default CheckElement