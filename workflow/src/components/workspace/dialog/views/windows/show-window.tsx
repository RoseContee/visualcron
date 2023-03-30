import React, { FC, ReactElement, useEffect } from 'react'
import {
    Base, WindowsShowWindow
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const ShowWindow: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as WindowsShowWindow,
        data = ctrl.data

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
    }

    return (
        <div className="text-center">
            <span className="text-link">Click to select</span>
        </div>
    )
}
export default ShowWindow