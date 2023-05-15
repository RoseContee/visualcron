import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelColumnMergeColumns,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'


const MergeColumns: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelColumnMergeColumns,
        props = act.props,
        [sourceColumn, setSourceColumn] = useState(props.sourceColumn),
        [destColumn, setDestColumn] = useState(props.destColumn)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['sourceColumn', 'destColumn'].includes(updating.which)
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
    }, [props, props.sourceColumn, props.destColumn])

    const resetLayout = () => {
        setSourceColumn(props.sourceColumn)
        setDestColumn(props.destColumn)
    }

    const onSourceColumnChange = (value: string) => {
        props.sourceColumn = value
        resetLayout()
    }

    const onDestColumnChange = (value: string) => {
        props.destColumn = value
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Source:</span>
                <Form property={properties.sourceColumn}
                    value={sourceColumn}
                    onChange={onSourceColumnChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">Destination:</span>
                <Form property={properties.destColumn}
                    value={destColumn}
                    onChange={onDestColumnChange}
                />
            </div>
        </>
    )
}

export default MergeColumns