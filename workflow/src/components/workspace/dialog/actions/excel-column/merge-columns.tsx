import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelColumnMergeColumns,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const MergeColumns: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelColumnMergeColumns,
        props = act.props,
        [sourceColumn, setSourceColumn] = useState(props.sourceColumn),
        [destColumn, setDestColumn] = useState(props.destColumn),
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
        setSourceColumn(props.sourceColumn)
        setDestColumn(props.destColumn)
    }

    const onSourceColumnChange = (value: string) => {
        props.sourceColumn = value
        act.ForceRendering()
    }

    const onDestColumnChange = (value: string) => {
        props.destColumn = value
        act.ForceRendering()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Source:</span>
                <Form property={properties.sourceColumn}
                    value={sourceColumn}
                    onChange={onSourceColumnChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">Destination:</span>
                <Form property={properties.destColumn}
                    value={destColumn}
                    onChange={onDestColumnChange}
                />
            </div>
        </>
    )
}

export default MergeColumns