import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelSheetCopySheet,
    IDialogProps
} from '../../../../../lib/actions'
import store, { setUpdatingProperty } from '../../../../../store'


const CopySheet: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelSheetCopySheet,
        props = act.props,
        [sourceSheet, setSourceSheet] = useState(props.sourceSheet),
        [destSheet, setDestSheet] = useState(props.destSheet)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selected = store.getState().actions.selected,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['sourceSheet', 'destSheet'].includes(updating.which)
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
    }, [props, props.sourceSheet, props.destSheet])

    const resetLayout = () => {
        setSourceSheet(props.sourceSheet)
        setDestSheet(props.destSheet)
    }

    const onSourceSheetChange = (value: string) => {
        props.sourceSheet = value
        resetLayout()
        act.ForceRedering()
    }

    const onDestSheetChange = (value: string) => {
        props.destSheet = value
        resetLayout()
        act.ForceRedering()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Source:</span>
                <Form property={properties.sourceSheet}
                    value={sourceSheet}
                    onChange={onSourceSheetChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">Destination:</span>
                <Form property={properties.destSheet}
                    value={destSheet}
                    onChange={onDestSheetChange}
                />
            </div>
        </>
    )
}

export default CopySheet