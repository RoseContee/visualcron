import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelSheetMoveSheet,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'


const MoveSheet: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelSheetMoveSheet,
        props = act.props,
        [sheet, setSheet] = useState(props.sheet),
        [afterSheet, setAfterSheet] = useState(props.afterSheet)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['sheet', 'afterSheet'].includes(updating.which)
                && action.index === selectedAction
            ) {
                resetLayout()
                updatingProperty(null)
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
    }, [props, props.sheet, props.afterSheet])

    const resetLayout = () => {
        setSheet(props.sheet)
        setAfterSheet(props.afterSheet)
    }

    const onSheetChange = (value: string) => {
        props.sheet = value
        resetLayout()
    }

    const onAfterSheetChange = (value: string) => {
        props.afterSheet = value
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Sheet:</span>
                <Form property={properties.sheet}
                    value={sheet}
                    onChange={onSheetChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">After Sheet:</span>
                <Form property={properties.afterSheet}
                    value={afterSheet}
                    onChange={onAfterSheetChange}
                />
            </div>
        </>
    )
}

export default MoveSheet