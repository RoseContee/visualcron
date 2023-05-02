import React, { FC, ReactElement } from 'react'
import {
    //ListSetValue as LListSetValue,
    IViewProps
} from '../../../../../lib/actions'


const ListSetValue: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ListSetValue