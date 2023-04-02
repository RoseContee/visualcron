import React, { FC, ReactElement, useEffect } from 'react'
import {
    ListDuplicate as LListDuplicate,
    IViewProps
} from '../../../../../lib/control'

const ListDuplicate: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    const ctrl = control as LListDuplicate,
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
export default ListDuplicate