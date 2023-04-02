import React, { FC, ReactElement, useEffect } from 'react'
import {
    WindowsMaximizeWindow,
    IViewProps
} from '../../../../../lib/control'

const MaximizeWindow: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    const ctrl = control as WindowsMaximizeWindow,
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
export default MaximizeWindow