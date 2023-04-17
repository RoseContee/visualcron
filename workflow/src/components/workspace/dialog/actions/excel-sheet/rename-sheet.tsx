import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    ExcelSheetRenameSheet,
    IViewProps
} from '../../../../../lib/actions'


const RenameSheet: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelSheetRenameSheet,
        data = act.data,
        [sheet, setSheet] = useState(data.sheet),
        [newName, setNewName] = useState(data.newName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setSheet(data.sheet)
        setNewName(data.newName)
    }

    const onSheetChange = (value: string) => {
        data.sheet = value
        act.ForceRedering()
        resetLayout()
    }

    const onNewNameChange = (value: string) => {
        data.newName = value
        act.ForceRedering()
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-20">Sheet:</span>
                <input type="text" className="form-control"
                    value={sheet}
                    onChange={e => onSheetChange(e.target.value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">New name:</span>
                <input type="text" className="form-control"
                    value={newName}
                    onChange={e => onNewNameChange(e.target.value)}
                />
            </div>
        </>
    )
}

export default RenameSheet