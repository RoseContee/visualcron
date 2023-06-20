import React, { FC, ReactElement } from 'react'
// import { WindowsShowWindow } from '../../../../../services'
import { IDialogProps } from '../../../../../types'


const ShowWindow: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to select</span>
        </div>
    )
}

export default ShowWindow