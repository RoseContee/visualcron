import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelColumnUnmergeColumns,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'


const UnmergeColumns: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelColumnUnmergeColumns,
        props = act.props,
        [column, setColumn] = useState(props.column)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['column'].includes(updating.which)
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
    }, [props, props.column])

    const resetLayout = () => {
        setColumn(props.column)
    }

    const onColumnChange = (value: string) => {
        props.column = value
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group">
                <span className="input-group-text me-1">Column:</span>
                <Form property={properties.column}
                    value={column}
                    onChange={onColumnChange}
                />
            </div>
        </>
    )
}

export default UnmergeColumns