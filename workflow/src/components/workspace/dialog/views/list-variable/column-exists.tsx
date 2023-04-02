import React, { FC, ReactElement, useEffect } from 'react'
import {
    ListColumnExists,
    IViewProps
} from '../../../../../lib/control'

const ColumnExists: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    const ctrl = control as ListColumnExists,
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
export default ColumnExists