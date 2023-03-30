import React, { FC, ReactElement, useEffect } from 'react'
import {
    Base, ListSave as LListSave
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const ListSave: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as LListSave,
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
export default ListSave