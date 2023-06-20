import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ExcelRowMergeRows, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const MergeRows: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ExcelRowMergeRows,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [sourceRow, setSourceRow] = useState(props.sourceRow),
        [destRow, setDestRow] = useState(props.destRow)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setSourceRow(props.sourceRow)
        setDestRow(props.destRow)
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
                <Form property={PropertiesService.property(actionType, 'sourceRow')}
                    value={sourceRow}
                    onChange={(value: string) => onValueChange('sourceRow', value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">Destination:</span>
                <Form property={PropertiesService.property(actionType, 'destRow')}
                    value={destRow}
                    onChange={(value: string) => onValueChange('destRow', value)}
                />
            </div>
        </>
    )
}

export default MergeRows