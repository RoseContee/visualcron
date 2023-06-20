import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelSheetRenameSheet,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const RenameSheet: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelSheetRenameSheet,
        props = act.props,
        [sheet, setSheet] = useState(props.sheet),
        [newName, setNewName] = useState(props.newName),
        [rendering, setRendering] = useState(0)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setRendering(store.getState().actions.rendering)
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setSheet(props.sheet)
        setNewName(props.newName)
    }

    const onSheetChange = (value: string) => {
        props.sheet = value
        act.ForceRendering()
    }

    const onNewNameChange = (value: string) => {
        props.newName = value
        act.ForceRendering()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-20">Sheet:</span>
                <Form property={properties.sheet}
                    value={sheet}
                    onChange={onSheetChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">New name:</span>
                <Form property={properties.newName}
                    value={newName}
                    onChange={onNewNameChange}
                />
            </div>
        </>
    )
}

export default RenameSheet