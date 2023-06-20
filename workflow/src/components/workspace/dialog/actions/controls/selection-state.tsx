import React, { FC, ReactElement } from 'react'
import {
    //ControlsSelectionState,
    IDialogProps
} from '../../../../../lib/actions'


const SelectionState: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    return (
        <div className="text-center">
            <span className="text-link">Click to select and element</span>
        </div>
    )
}

export default SelectionState