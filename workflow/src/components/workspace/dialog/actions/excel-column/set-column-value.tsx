import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelColumnSetColumnValue,
    IViewProps
} from '../../../../../lib/actions'


const SetColumnValue: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as ExcelColumnSetColumnValue,
        props = act.props,
        [column, setColumn] = useState(props.column),
        [value, setValue] = useState(props.value)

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