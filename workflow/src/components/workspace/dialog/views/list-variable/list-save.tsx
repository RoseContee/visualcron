import React, { FC, ReactElement, useEffect } from 'react'
import {
    ListSave as LListSave,
    IViewProps
} from '../../../../../lib/control'

const ListSave: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    const ctrl = control as LListSave,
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
export default ListSave