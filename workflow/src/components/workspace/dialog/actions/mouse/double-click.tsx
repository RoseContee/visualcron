import React, { FC, ReactElement } from 'react'
// import { MouseDoubleClick } from '../../../../../services'
import { IDialogProps } from '../../../../../types'


const DoubleClick: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to select and element</span>
        </div>
    )
}

export default DoubleClick