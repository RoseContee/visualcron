import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    FileCreateShortcut, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'

import IconVariables from '../../../../../assets/icons/variables.png'


const CreateShortcut: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as FileCreateShortcut,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [sourceFilePath, setSourceFilePath] = useState(props.sourceFilePath),
        [destinationFilePath, setDestinationFilePath] = useState(props.destinationFilePath)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setSourceFilePath(props.sourceFilePath)
        setDestinationFilePath(props.destinationFilePath)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-45">Source file path:</span>
                <Form property={PropertiesService.property(actionType, 'sourceFilePath')}
                    value={sourceFilePath}
                    onChange={(value: string) => onValueChange('sourceFilePath', value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-45">Destination folder path:</span>
                <Form property={PropertiesService.property(actionType, 'destinationFilePath')}
                    value={destinationFilePath}
                    onChange={(value: string) => onValueChange('destinationFilePath', value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default CreateShortcut