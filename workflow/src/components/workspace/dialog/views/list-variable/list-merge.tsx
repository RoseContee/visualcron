import React, { FC, ReactElement, useEffect } from 'react'
import {
    Base, ListMerge as LListMerge
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const ListMerge: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as LListMerge,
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
export default ListMerge