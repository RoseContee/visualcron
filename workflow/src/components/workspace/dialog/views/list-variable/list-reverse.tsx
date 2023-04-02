import React, { FC, ReactElement, useEffect } from 'react'
import {
    ListReverse as LListReverse,
    IViewProps
} from '../../../../../lib/control'

const ListReverse: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    const ctrl = control as LListReverse,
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
export default ListReverse