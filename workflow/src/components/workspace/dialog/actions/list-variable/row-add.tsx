import React, { FC, ReactElement } from 'react'
import {
    //ListRowAdd,
    IViewProps
} from '../../../../../lib/actions'


const RowAdd: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default RowAdd