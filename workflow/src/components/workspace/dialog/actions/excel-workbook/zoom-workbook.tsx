import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ExcelWorkbookZoomWorkbook, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const ZoomWorkbook: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ExcelWorkbookZoomWorkbook,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [workbook, setWorkbook] = useState(props.workbook),
        [zoom, setZoom] = useState(props.zoom)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setWorkbook(props.workbook)
        setZoom(props.zoom)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-20">Workbook:</span>
                <Form property={PropertiesService.property(actionType, 'workbook')}
                    value={workbook}
                    onChange={(value: string) => onValueChange('workbook', value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">Zoom:</span>
                <Form property={PropertiesService.property(actionType, 'zoom')}
                    value={zoom}
                    onChange={(value: string) => onValueChange('zoom', value)}
                />
            </div>
        </>
    )
}

export default ZoomWorkbook