import React, { FC, ReactElement, useEffect } from 'react'
import {
    Base, ListColumnDelete
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const ColumnDelete: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ListColumnDelete,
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
export default ColumnDelete