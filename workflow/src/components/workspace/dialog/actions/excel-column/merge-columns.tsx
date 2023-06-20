import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ExcelColumnMergeColumns, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const MergeColumns: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ExcelColumnMergeColumns,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [sourceColumn, setSourceColumn] = useState(props.sourceColumn),
        [destColumn, setDestColumn] = useState(props.destColumn)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setSourceColumn(props.sourceColumn)
        setDestColumn(props.destColumn)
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
                <Form property={PropertiesService.property(actionType, 'sourceColumn')}
                    value={sourceColumn}
                    onChange={(value: string) => onValueChange('sourceColumn', value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">Destination:</span>
                <Form property={PropertiesService.property(actionType, 'destColumn')}
                    value={destColumn}
                    onChange={(value: string) => onValueChange('destColumn', value)}
                />
            </div>
        </>
    )
}

export default MergeColumns