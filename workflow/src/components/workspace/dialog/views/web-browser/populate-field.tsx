import React, { FC, ReactElement } from 'react'
import {
    //WebBrowserPopulateField,
    IViewProps
} from '../../../../../lib/control'

const PopulateField: FC<IViewProps> = (
    { control }: IViewProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to open settings</span>
        </div>
    )
}
export default PopulateField