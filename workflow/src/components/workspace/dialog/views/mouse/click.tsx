import React, { FC, ReactElement, useEffect } from 'react'
import {
    MouseClick,
    IViewProps
} from '../../../../../lib/control'

const Click: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    const ctrl = control as MouseClick,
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
export default Click