import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelRowMergeRows,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const MergeRows: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelRowMergeRows,
        props = act.props,
        [sourceRow, setSourceRow] = useState(props.sourceRow),
        [destRow, setDestRow] = useState(props.destRow),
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
        setSourceRow(props.sourceRow)
        setDestRow(props.destRow)
    }

    const onSourceRowChange = (value: string) => {
        props.sourceRow = value
        act.ForceRendering()
    }

    const onDestRowChange = (value: string) => {
        props.destRow = value
        act.ForceRendering()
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