import React, { FC, ReactElement } from 'react'
import {
    //ListSubtract as LListSubtract,
    IViewProps
} from '../../../../../lib/actions'


const ListSubtract: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListSubtract