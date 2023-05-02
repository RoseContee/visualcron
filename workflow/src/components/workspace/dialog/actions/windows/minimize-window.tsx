import React, { FC, ReactElement } from 'react'
import {
    //WindowsMinimizeWindow,
    IViewProps
} from '../../../../../lib/actions'


const MinimizeWindow: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to select</span>
        </div>
    )
}

export default MinimizeWindow