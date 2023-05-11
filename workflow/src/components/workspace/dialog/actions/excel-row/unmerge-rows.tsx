import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelRowUnmergeRows,
    IDialogProps
} from '../../../../../lib/actions'
import store, { setUpdatingProperty } from '../../../../../store'


const UnmergeRows: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelRowUnmergeRows,
        props = act.props,
        [row, setRow] = useState(props.row)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selected = store.getState().actions.selected,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['row'].includes(updating.which)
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
    }, [props, props.row])

    const resetLayout = () => {
        setRow(props.row)
    }

    const onRowChange = (value: string) => {
        props.row = value
        resetLayout()
        act.ForceRedering()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group">
                <span className="input-group-text me-1">Row:</span>
                <Form property={properties.row}
                    value={row}
                    onChange={onRowChange}
                />
            </div>
        </>
    )
}

export default UnmergeRows