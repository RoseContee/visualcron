import React, { FC, ReactElement, useEffect } from 'react'
import {
    ListDistinct as LListDistinct,
    IViewProps
} from '../../../../../lib/control'

const ListDistinct: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    const ctrl = control as LListDistinct,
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
export default ListDistinct