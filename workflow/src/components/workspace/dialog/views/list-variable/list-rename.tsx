import React, { FC, ReactElement, useEffect } from 'react'
import {
    ListRename as LListRename,
    IViewProps
} from '../../../../../lib/control'

const ListRename: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    const ctrl = control as LListRename,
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
export default ListRename