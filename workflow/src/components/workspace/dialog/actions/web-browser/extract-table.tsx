import React, { FC, ReactElement } from 'react'
// import { WebBrowserExtractTable } from '../../../../../services'
import { IDialogProps } from '../../../../../types'


const ExtractTable: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ExtractTable