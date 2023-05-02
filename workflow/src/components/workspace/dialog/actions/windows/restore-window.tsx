import React, { FC, ReactElement } from 'react'
import {
    //WindowsRestoreWindow,
    IViewProps
} from '../../../../../lib/actions'


const RestoreWindow: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to select</span>
        </div>
    )
}

export default RestoreWindow