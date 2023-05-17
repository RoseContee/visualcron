import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelWorkbookZoomWorkbook,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const ZoomWorkbook: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelWorkbookZoomWorkbook,
        props = act.props,
        [workbook, setWorkbook] = useState(props.workbook),
        [zoom, setZoom] = useState(props.zoom),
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
        setWorkbook(props.workbook)
        setZoom(props.zoom)
    }

    const onWorkbookChange = (value: string) => {
        props.workbook = value
        act.ForceRendering()
    }

    const onZoomChange = (value: number) => {
        props.zoom = value
        act.ForceRendering()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-20">Workbook:</span>
                <Form property={properties.workbook}
                    value={workbook}
                    onChange={onWorkbookChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">Zoom:</span>
                <Form property={properties.zoom}
                    value={zoom}
                    onChange={onZoomChange}
                />
            </div>
        </>
    )
}

export default ZoomWorkbook