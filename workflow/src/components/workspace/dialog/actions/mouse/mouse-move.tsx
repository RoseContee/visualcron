import React, { FC, ReactElement } from 'react'
import {
    //MouseMouseMove,
    IViewProps
} from '../../../../../lib/actions'


const MouseMove: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to select and element</span>
        </div>
    )
}

export default MouseMove