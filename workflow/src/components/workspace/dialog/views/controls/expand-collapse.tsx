import React, { FC, ReactElement, useEffect } from 'react'
import { BaseClass } from '../../../../../lib/control'

interface Props {
    control: BaseClass
}

const ExpandCollapse: FC<Props> = ({ control }: Props): ReactElement => {
    const data = control.data

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
    }

    return (
        <>
            <div className="text-center">
                <span className="text-link">Click to select and element</span>
            </div>
        </>
    )
}
export default ExpandCollapse