import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelSheetSetPageOrientation,
    IDialogProps
} from '../../../../../lib/actions'
import store, { setUpdatingProperty } from '../../../../../store'


const SetPageOrientation: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelSheetSetPageOrientation,
        props = act.props,
        [sheet, setSheet] = useState(props.sheet),
        [orientation, setOrientation] = useState(props.orientation)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selected = store.getState().actions.selected,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['sheet', 'orientation'].includes(updating.which)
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
    }, [props, props.sheet, props.orientation])

    const resetLayout = () => {
        setSheet(props.sheet)
        setOrientation(props.orientation)
    }

    const onSheetChange = (value: string) => {
        props.sheet = value
        resetLayout()
        act.ForceRedering()
    }

    const onOrientationChange = (value: string) => {
        props.orientation = value
        resetLayout()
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
                <span className="input-group-text w-20">Orientaion:</span>
                <Form property={properties.orientation}
                    value={orientation}
                    onChange={onOrientationChange}
                />
            </div>
        </>
    )
}

export default SetPageOrientation