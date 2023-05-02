import React, { FC, ReactElement } from 'react'
import {
    //WindowsShowWindow,
    IViewProps
} from '../../../../../lib/actions'


const ShowWindow: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to select</span>
        </div>
    )
}

export default ShowWindow