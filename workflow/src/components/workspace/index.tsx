import React, { FC, ReactElement } from 'react'
import Dialog from './dialog'
import { Base } from '../../lib/actions'


interface Props {
    action: Base
}

const Workspace: FC<Props> = (
    { action }: Props
): ReactElement => {

    return (
        <div className="workspace">
            <div className="workspace-area">
                <Dialog action={action} root={true} />
            </div>
        </div>
    )
}

export default Workspace