import React, { FC, ReactElement, useEffect } from 'react'
import {
    Base, ListSubtract as LListSubtract
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const ListSubtract: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as LListSubtract,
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
export default ListSubtract