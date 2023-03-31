import React, { FC, ReactElement } from 'react'
import {
    Base, //WebBrowserPopulateField
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const PopulateField: FC<Props> = ({ control }: Props): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}
export default PopulateField