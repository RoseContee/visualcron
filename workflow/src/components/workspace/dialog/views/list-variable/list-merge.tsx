import React, { FC, ReactElement, useEffect } from 'react'
import {
    ListMerge as LListMerge,
    IViewProps
} from '../../../../../lib/control'

const ListMerge: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    const ctrl = control as LListMerge,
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
export default ListMerge