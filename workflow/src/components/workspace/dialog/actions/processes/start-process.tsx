import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ProcessesStartProcess, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'

import IconVariables from '../../../../../assets/icons/variables.png'


const StartProcess: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ProcessesStartProcess,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [fileName, setFileName] = useState(props.fileName),
        [args, setArgs] = useState(props.arguments)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setFileName(props.fileName)
        setArgs(props.arguments)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-30">File name:</span>
                <Form property={PropertiesService.property(actionType, 'fileName')}
                    value={fileName}
                    onChange={(value: string) => onValueChange('fileName', value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-30">Arguments:</span>
                <Form property={PropertiesService.property(actionType, 'arguments')}
                    value={args}
                    onChange={(value: string) => onValueChange('arguments', value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default StartProcess