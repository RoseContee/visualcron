import React, { FC, ReactElement } from 'react'
import Dialog from './dialog'
import {
    OtherSequence, IActionType, newAction
} from '../../lib/actions'
import { selectAction } from '../../store'


interface Props {}

const Workspace: FC<Props> = (): ReactElement => {
    const action = newAction(OtherSequence.name as IActionType)
    selectAction(action.index)

    return (
        <div className="workspace">
            <div className="workspace-area">
                <Dialog action={action} root={true} />
            </div>
        </div>
    )
}

export default Workspace