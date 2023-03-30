import React, { FC, ReactElement, useEffect } from 'react'
import {
    Base, ListGetInfo as LListGetInfo
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const ListGetInfo: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as LListGetInfo,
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
export default ListGetInfo