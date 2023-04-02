import React, { FC, ReactElement, useEffect } from 'react'
import {
    WindowsMinimizeWindow,
    IViewProps
} from '../../../../../lib/control'

const MinimizeWindow: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    const ctrl = control as WindowsMinimizeWindow,
        data = ctrl.data

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
    }

    return (
        <div className="text-center">
            <span className="text-link">Click to select</span>
        </div>
    )
}
export default MinimizeWindow