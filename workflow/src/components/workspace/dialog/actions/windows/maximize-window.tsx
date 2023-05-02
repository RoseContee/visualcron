import React, { FC, ReactElement } from 'react'
import {
    //WindowsMaximizeWindow,
    IViewProps
} from '../../../../../lib/actions'


const MaximizeWindow: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to select</span>
        </div>
    )
}

export default MaximizeWindow