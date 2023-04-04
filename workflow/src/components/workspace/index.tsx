import React, { FC, ReactElement } from 'react'
import Dialog from './dialog'
import {
    OtherSequence, IControlType, newControl
} from '../../lib/control'

const control = newControl(OtherSequence.name as IControlType)

interface Props {}

const Workspace: FC<Props> = (): ReactElement => {
    return (
        <div className="workspace">
            <div className="workspace-area">
                <Dialog control={control} root={true} />
            </div>
        </div>
    )
}
export default Workspace