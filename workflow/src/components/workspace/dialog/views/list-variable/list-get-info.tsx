import React, { FC, ReactElement, useEffect } from 'react'
import {
    ListGetInfo as LListGetInfo,
    IViewProps
} from '../../../../../lib/control'

const ListGetInfo: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    const ctrl = control as LListGetInfo,
        data = ctrl.data

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
    }

    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}
export default ListGetInfo