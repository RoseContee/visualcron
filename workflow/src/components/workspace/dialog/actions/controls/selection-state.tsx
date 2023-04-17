import React, { FC, ReactElement, useEffect } from 'react'
import {
    ControlsSelectionState,
    IViewProps
} from '../../../../../lib/actions'


const SelectionState: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ControlsSelectionState,
        data = act.data

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
    }

    return (
        <div className="text-center">
            <span className="text-link">Click to select and element</span>
        </div>
    )
}

export default SelectionState