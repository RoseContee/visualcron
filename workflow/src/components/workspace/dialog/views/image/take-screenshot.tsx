import React, { FC, ReactElement, useEffect } from 'react'
import { Base } from '../../../../../lib/control'

interface Props {
    control: Base
}

const TakeScreenshot: FC<Props> = ({ control }: Props): ReactElement => {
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
                <span className="text-link">Click to open settings</span>
            </div>
        </>
    )
}
export default TakeScreenshot