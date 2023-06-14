import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    FolderCopyFolder, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'

import IconVariables from '../../../../../assets/icons/variables.png'


const CopyFolder: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as FolderCopyFolder,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [sourceFolder, setSourceFolder] = useState(props.sourceFolder),
        [destinationFolder, setDestinationFolder] = useState(props.destinationFolder)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setSourceFolder(props.sourceFolder)
        setDestinationFolder(props.destinationFolder)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Source folder:</span>
                <Form property={PropertiesService.property(actionType, 'sourceFolder')}
                    value={sourceFolder}
                    onChange={(value: string) => onValueChange('sourceFolder', value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-35">Destination folder:</span>
                <Form property={PropertiesService.property(actionType, 'destinationFolder')}
                    value={destinationFolder}
                    onChange={(value: string) => onValueChange('destinationFolder', value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default CopyFolder