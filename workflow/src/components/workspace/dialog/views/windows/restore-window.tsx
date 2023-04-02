import React, { FC, ReactElement, useEffect } from 'react'
import {
    WindowsRestoreWindow,
    IViewProps
} from '../../../../../lib/control'

const RestoreWindow: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    const ctrl = control as WindowsRestoreWindow,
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
export default RestoreWindow