import React, { FC, ReactElement } from 'react'
import {
    //WebBrowserExtractTable,
    IViewProps
} from '../../../../../lib/actions'


const ExtractTable: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}

export default ExtractTable