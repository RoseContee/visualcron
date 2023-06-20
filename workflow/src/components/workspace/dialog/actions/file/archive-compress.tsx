import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    FileArchiveCompress, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'

import IconVariables from '../../../../../assets/icons/variables.png'


const ArchiveCompress: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as FileArchiveCompress,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [compressedFilePath, setCompressedFilePath] = useState(props.compressedFilePath)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setCompressedFilePath(props.compressedFilePath)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text me-1">Select:</span>
                <div className="input-group-text form-button px-1">
                    File filter
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text me-1">Compressed file path:</span>
                <Form property={PropertiesService.property(actionType, 'compressedFilePath')}
                    value={compressedFilePath}
                    onChange={(value: string) => onValueChange('compressedFilePath', value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default ArchiveCompress