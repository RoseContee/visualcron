import React, { FC, ReactElement } from 'react'
import Dialog from './dialog'
import { OtherSequence, ControlType, newControl } from '../../lib/control'

const control = newControl(OtherSequence.name as ControlType)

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