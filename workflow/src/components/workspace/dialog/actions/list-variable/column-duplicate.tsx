import React, { FC, ReactElement } from 'react'
import {
    //ListColumnDuplicate,
    IViewProps
} from '../../../../../lib/actions'


const ColumnDuplicate: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ColumnDuplicate