import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelColumnSelectColumn,
    IViewProps
} from '../../../../../lib/actions'


const SelectColumn: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as ExcelColumnSelectColumn,
        props = act.props,
        [column, setColumn] = useState(props.column)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.column])

    const resetLayout = () => {
        setColumn(props.column)
    }

    const onColumnChange = (value: string) => {
        props.column = value
        act.updated = true
        act.ForceRedering()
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

export default SelectColumn