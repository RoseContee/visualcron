import React, { FC, ReactElement } from 'react'
import {
    //WebBrowserSelectText,
    IViewProps
} from '../../../../../lib/actions'


const SelectText: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default SelectText