import React, { FC, ReactElement, useEffect } from 'react'
import {
    MouseMouseMove,
    IViewProps
} from '../../../../../lib/control'

const MouseMove: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    const ctrl = control as MouseMouseMove,
        data = ctrl.data

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
    }

    return (
        <div className="text-center">
            <span className="text-link">Click to select and element</span>
        </div>
    )
}
export default MouseMove