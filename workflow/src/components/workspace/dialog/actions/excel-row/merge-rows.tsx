import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelRowMergeRows,
    IDialogProps
} from '../../../../../lib/actions'
import store, { setUpdatingProperty } from '../../../../../store'


const MergeRows: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelRowMergeRows,
        props = act.props,
        [sourceRow, setSourceRow] = useState(props.sourceRow),
        [destRow, setDestRow] = useState(props.destRow)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selected = store.getState().actions.selected,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['sourceRow', 'destRow'].includes(updating.which)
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
    }, [props, props.sourceRow, props.destRow])

    const resetLayout = () => {
        setSourceRow(props.sourceRow)
        setDestRow(props.destRow)
    }

    const onSourceRowChange = (value: string) => {
        props.sourceRow = value
        resetLayout()
        act.ForceRedering()
    }

    const onDestRowChange = (value: string) => {
        props.destRow = value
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
                <Form property={properties.sourceRow}
                    value={sourceRow}
                    onChange={onSourceRowChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">Destination:</span>
                <Form property={properties.destRow}
                    value={destRow}
                    onChange={onDestRowChange}
                />
            </div>
        </>
    )
}

export default MergeRows