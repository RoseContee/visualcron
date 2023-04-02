import React, { FC, ReactElement, useEffect } from 'react'
import {
    WindowsShowWindow,
    IViewProps
} from '../../../../../lib/control'

const ShowWindow: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    const ctrl = control as WindowsShowWindow,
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
export default ShowWindow