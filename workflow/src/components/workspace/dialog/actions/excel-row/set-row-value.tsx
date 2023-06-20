import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelRowSetRowValue,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const SetRowValue: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelRowSetRowValue,
        props = act.props,
        [row, setRow] = useState(props.row),
        [value, setValue] = useState(props.value),
        [rendering, setRendering] = useState(0)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setRendering(store.getState().actions.rendering)
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setRow(props.row)
        setValue(props.value)
    }

    const onRowChange = (value: string) => {
        props.row = value
        act.ForceRendering()
    }

    const onValueChange = (value: string) => {
        props.value = value
        act.ForceRendering()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-15">Row:</span>
                <Form property={properties.row}
                    value={row}
                    onChange={onRowChange}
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

export default SetRowValue