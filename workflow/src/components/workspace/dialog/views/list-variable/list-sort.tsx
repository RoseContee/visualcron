import React, { FC, ReactElement, useEffect } from 'react'
import {
    ListSort as LListSort,
    IViewProps
} from '../../../../../lib/control'

const ListSort: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    const ctrl = control as LListSort,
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
export default ListSort