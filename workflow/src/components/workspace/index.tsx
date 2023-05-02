import React, { FC, ReactElement } from 'react'
import Dialog from './dialog'
import { Base } from '../../lib/actions'


interface Props {
    root: Base
}

const Workspace: FC<Props> = (
    { root }: Props
): ReactElement => {

    return (
        <div className="workspace">
            <div className="workspace-area">
                <Dialog action={root} isRoot={true} />
            </div>
        </div>
    )
}

export default Workspace