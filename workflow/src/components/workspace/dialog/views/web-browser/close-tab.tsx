import React, { FC, ReactElement } from 'react'
import {
    Base, //WebBrowserCloseTab
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const CloseTab: FC<Props> = ({ control }: Props): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}
export default CloseTab