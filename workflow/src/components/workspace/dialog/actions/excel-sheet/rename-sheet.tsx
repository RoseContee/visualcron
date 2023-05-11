import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelSheetRenameSheet,
    IDialogProps
} from '../../../../../lib/actions'
import store, { setUpdatingProperty } from '../../../../../store'


const RenameSheet: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelSheetRenameSheet,
        props = act.props,
        [sheet, setSheet] = useState(props.sheet),
        [newName, setNewName] = useState(props.newName)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selected = store.getState().actions.selected,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['sheet', 'newName'].includes(updating.which)
                && action.index === selected
            ) {
                resetLayout()
                setUpdatingProperty(null)
            }
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.sheet, props.newName])

    const resetLayout = () => {
        setSheet(props.sheet)
        setNewName(props.newName)
    }

    const onSheetChange = (value: string) => {
        props.sheet = value
        resetLayout()
        act.ForceRedering()
    }

    const onNewNameChange = (value: string) => {
        props.newName = value
        resetLayout()
        act.ForceRedering()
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