import React, { FC, ReactElement, useEffect } from 'react'
import {
    Base, MouseDoubleClick
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const DoubleClick: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as MouseDoubleClick,
        data = ctrl.data

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
    }

    return (
        <div className="text-center">
            <span className="text-link">Click to select and element</span>
        </div>
    )
}
export default DoubleClick