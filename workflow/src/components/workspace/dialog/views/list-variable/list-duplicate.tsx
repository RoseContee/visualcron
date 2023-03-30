import React, { FC, ReactElement, useEffect } from 'react'
import {
    Base, ListDuplicate as LListDuplicate
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const ListDuplicate: FC<Props> = ({ control }: Props): ReactElement => {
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