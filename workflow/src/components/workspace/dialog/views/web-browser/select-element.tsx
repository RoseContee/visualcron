import React, { FC, ReactElement } from 'react'
import {
    //WebBrowserSelectElement,
    IViewProps
} from '../../../../../lib/control'

const SelectElement: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}
export default SelectElement