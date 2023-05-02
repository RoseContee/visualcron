import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelRowSetRowValue,
    IViewProps
} from '../../../../../lib/actions'


const SetRowValue: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as ExcelRowSetRowValue,
        props = act.props,
        [row, setRow] = useState(props.row),
        [value, setValue] = useState(props.value)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.row, props.value])

    const resetLayout = () => {
        setRow(props.row)
        setValue(props.value)
    }

    const onRowChange = (value: string) => {
        props.row = value
        act.updated = true
        act.ForceRedering()
    }

    const onValueChange = (value: string) => {
        props.value = value
        act.updated = true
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