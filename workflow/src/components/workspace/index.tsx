import React, { FC, ReactElement } from 'react'
import Dialog from './dialog'
import {
    OtherSequence, IActionType, newAction
} from '../../lib/actions'


interface Props {}

const Workspace: FC<Props> = (): ReactElement => {
    const action = newAction(OtherSequence.name as IActionType)

    return (
        <div className="workspace">
            <div className="workspace-area">
                <Dialog action={action} root={true} />
            </div>
        </div>
    )
}

export default Workspace