import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelRowUnmergeRows,
    IViewProps
} from '../../../../../lib/actions'


const UnmergeRows: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as ExcelRowUnmergeRows,
        props = act.props,
        [row, setRow] = useState(props.row)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.row])

    const resetLayout = () => {
        setRow(props.row)
    }

    const onRowChange = (value: string) => {
        props.row = value
        act.updated = true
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