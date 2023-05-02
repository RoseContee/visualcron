import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelRowMergeRows,
    IViewProps
} from '../../../../../lib/actions'


const MergeRows: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as ExcelRowMergeRows,
        props = act.props,
        [sourceRow, setSourceRow] = useState(props.sourceRow),
        [destRow, setDestRow] = useState(props.destRow)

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
        act.updated = true
        act.ForceRedering()
    }

    const onDestRowChange = (value: string) => {
        props.destRow = value
        act.updated = true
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