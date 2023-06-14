import React, { FC, ReactElement } from 'react'
// import { WindowsCloseWindow } from '../../../../../services'
import { IDialogProps } from '../../../../../types'


const CloseWindow: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to select</span>
        </div>
    )
}

export default CloseWindow