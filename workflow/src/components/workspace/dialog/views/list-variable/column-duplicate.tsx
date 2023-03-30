import React, { FC, ReactElement, useEffect } from 'react'
import {
    Base, ListColumnDuplicate
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const ColumnDuplicate: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ListColumnDuplicate,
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
export default ColumnDuplicate