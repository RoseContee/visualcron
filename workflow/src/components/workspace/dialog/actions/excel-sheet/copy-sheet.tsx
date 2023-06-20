import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ExcelSheetCopySheet, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const CopySheet: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ExcelSheetCopySheet,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [sourceSheet, setSourceSheet] = useState(props.sourceSheet),
        [destSheet, setDestSheet] = useState(props.destSheet)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setSourceSheet(props.sourceSheet)
        setDestSheet(props.destSheet)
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
                <span className="input-group-text w-25">Source:</span>
                <Form property={PropertiesService.property(actionType, 'sourceSheet')}
                    value={sourceSheet}
                    onChange={(value: string) => onValueChange('sourceSheet', value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">Destination:</span>
                <Form property={PropertiesService.property(actionType, 'destSheet')}
                    value={destSheet}
                    onChange={(value: string) => onValueChange('destSheet', value)}
                />
            </div>
        </>
    )
}

export default CopySheet