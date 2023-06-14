import React, { FC, ReactElement } from 'react'
// import { WebBrowserNavigateToURL } from '../../../../../services'
import { IDialogProps } from '../../../../../types'


const NavigateToURL: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default NavigateToURL