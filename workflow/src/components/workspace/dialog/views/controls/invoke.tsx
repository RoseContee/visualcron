import React, { FC, ReactElement, useEffect } from 'react'
import {
    Base, ControlsInvoke
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const Invoke: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ControlsInvoke,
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
export default Invoke