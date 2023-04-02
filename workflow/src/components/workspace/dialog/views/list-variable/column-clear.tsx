import React, { FC, ReactElement, useEffect } from 'react'
import {
    ListColumnClear,
    IViewProps
} from '../../../../../lib/control'

const ColumnClear: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    const ctrl = control as ListColumnClear,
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
export default ColumnClear