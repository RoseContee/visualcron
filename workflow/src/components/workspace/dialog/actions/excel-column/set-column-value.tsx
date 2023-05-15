import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelColumnSetColumnValue,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'


const SetColumnValue: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelColumnSetColumnValue,
        props = act.props,
        [column, setColumn] = useState(props.column),
        [value, setValue] = useState(props.value)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['column', 'value'].includes(updating.which)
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
    }, [props, props.column, props.value])

    const resetLayout = () => {
        setColumn(props.column)
        setValue(props.value)
    }

    const onColumnChange = (value: string) => {
        props.column = value
        resetLayout()
    }

    const onValueChange = (value: string) => {
        props.value = value
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-15">Column:</span>
                <Form property={properties.column}
                    value={column}
                    onChange={onColumnChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-15">Value:</span>
                <Form property={properties.value}
                    value={value}
                    onChange={onValueChange}
                />
            </div>
        </>
    )
}

export default SetColumnValue