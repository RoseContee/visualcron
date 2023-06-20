import React, { FC, ReactElement } from 'react'
// import { ControlsInvoke } from '../../../../../services'
import { IDialogProps } from '../../../../../types'


const Invoke: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to select and element</span>
        </div>
    )
}

export default Invoke