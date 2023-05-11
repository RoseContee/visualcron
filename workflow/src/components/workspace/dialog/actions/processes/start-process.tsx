import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ProcessesStartProcess,
    IDialogProps
} from '../../../../../lib/actions'
import store, { setUpdatingProperty } from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const StartProcess: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ProcessesStartProcess,
        props = act.props,
        [fileName, setFileName] = useState(props.fileName),
        [argument, setArgument] = useState(props.argument)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selected = store.getState().actions.selected,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['fileName', 'argument'].includes(updating.which)
                && action.index === selected
            ) {
                resetLayout()
                setUpdatingProperty(null)
            }
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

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
        resetLayout()
        act.ForceRedering()
    }

    const onArgumentChange = (value: string) => {
        props.argument = value
        resetLayout()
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