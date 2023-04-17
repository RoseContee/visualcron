import React, { FC, ReactElement, useEffect } from 'react'
import {
    ListColumnRename,
    IViewProps
} from '../../../../../lib/actions'


const ColumnRename: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ListColumnRename,
        data = act.data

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

export default ColumnRename