import React, { FC, ReactElement, useEffect } from 'react'
import {
    ListSubtract as LListSubtract,
    IViewProps
} from '../../../../../lib/control'

const ListSubtract: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    const ctrl = control as LListSubtract,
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
export default ListSubtract