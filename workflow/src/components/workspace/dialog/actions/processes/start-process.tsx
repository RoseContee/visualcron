import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ProcessesStartProcess,
    IViewProps
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const StartProcess: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as ProcessesStartProcess,
        props = act.props,
        [fileName, setFileName] = useState(props.fileName),
        [argument, setArgument] = useState(props.argument)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.fileName, props.argument])

    const resetLayout = () => {
        setFileName(props.fileName)
        setArgument(props.argument)
    }

    const onFileNameChange = (value: string) => {
        props.fileName = value
        act.updated = true
        act.ForceRedering()
    }

    const onArgumentChange = (value: string) => {
        props.argument = value
        act.updated = true
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-30">File name:</span>
                <Form property={properties.fileName}
                    value={fileName}
                    onChange={onFileNameChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-30">Arguments:</span>
                <Form property={properties.argument}
                    value={argument}
                    onChange={onArgumentChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default StartProcess