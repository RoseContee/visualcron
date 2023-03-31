import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, ExcelWorkbookZoomWorkbook
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const ZoomWorkbook: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ExcelWorkbookZoomWorkbook,
        data = ctrl.data,
        [workbook, setWorkbook] = useState(data.workbook),
        [zoom, setZoom] = useState(data.zoom)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setWorkbook(data.workbook)
        setZoom(data.zoom)
    }

    const onWorkbookChange = (value: string) => {
        data.workbook = value
        ctrl.ForceRedering()
        resetLayout()
    }

    const onZoomChange = (value: number) => {
        data.zoom = value
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-20">Workbook:</span>
                <input type="text" className="form-control"
                    value={workbook}
                    onChange={e => onWorkbookChange(e.target.value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">Zoom:</span>
                <input type="number" className="form-control"
                    value={zoom}
                    onChange={e => onZoomChange(+e.target.value)}
                />
            </div>
        </>
    )
}
export default ZoomWorkbook