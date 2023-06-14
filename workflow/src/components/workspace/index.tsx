import React, { FC, ReactElement, useEffect, useState } from 'react'
import Dialog from './dialog'
import { useAppSelector } from '../../store'
import { getResetRoot } from '../../store/settings'
import { AppService } from '../../services'


interface Props {}

const Workspace: FC<Props> = ({}: Props): ReactElement => {
    const resetRoot = useAppSelector(getResetRoot),
        [root, setRoot] = useState(AppService.root())

    useEffect(() => {
        setRoot(AppService.root())
		// eslint-disable-next-line
    }, [resetRoot])

    return (
        <div className="workspace">
            <div className="workspace-area">
                <Dialog action={root} isRoot={true} />
            </div>
        </div>
    )
}

export default Workspace