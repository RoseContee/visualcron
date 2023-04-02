import React, { FC, ReactElement, useEffect } from 'react'
import {
    ListSetValue as LListSetValue,
    IViewProps
} from '../../../../../lib/control'

const ListSetValue: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    const ctrl = control as LListSetValue,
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
export default ListSetValue