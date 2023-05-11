import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelSheetActivateSheet,
    IDialogProps
} from '../../../../../lib/actions'
import store, { setUpdatingProperty } from '../../../../../store'


const ActivateSheet: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelSheetActivateSheet,
        props = act.props,
        [sheet, setSheet] = useState(props.sheet)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selected = store.getState().actions.selected,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['sheet'].includes(updating.which)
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
    }, [props, props.sheet])

    const resetLayout = () => {
        setSheet(props.sheet)
    }

    const onSheetChange = (value: string) => {
        props.sheet = value
        resetLayout()
        act.ForceRedering()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group">
                <span className="input-group-text me-1">Sheet:</span>
                <Form property={properties.sheet}
                    value={sheet}
                    onChange={onSheetChange}
                />
            </div>
        </>
    )
}

export default ActivateSheet