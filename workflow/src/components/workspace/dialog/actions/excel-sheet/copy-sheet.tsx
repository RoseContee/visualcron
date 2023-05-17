import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelSheetCopySheet,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const CopySheet: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelSheetCopySheet,
        props = act.props,
        [sourceSheet, setSourceSheet] = useState(props.sourceSheet),
        [destSheet, setDestSheet] = useState(props.destSheet),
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
        setSourceSheet(props.sourceSheet)
        setDestSheet(props.destSheet)
    }

    const onSourceSheetChange = (value: string) => {
        props.sourceSheet = value
        act.ForceRendering()
    }

    const onDestSheetChange = (value: string) => {
        props.destSheet = value
        act.ForceRendering()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Source:</span>
                <Form property={properties.sourceSheet}
                    value={sourceSheet}
                    onChange={onSourceSheetChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">Destination:</span>
                <Form property={properties.destSheet}
                    value={destSheet}
                    onChange={onDestSheetChange}
                />
            </div>
        </>
    )
}

export default CopySheet