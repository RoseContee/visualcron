import React, { FC, ReactElement } from 'react'
import {
    //ListColumnClear,
    IViewProps
} from '../../../../../lib/actions'


const ColumnClear: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ColumnClear