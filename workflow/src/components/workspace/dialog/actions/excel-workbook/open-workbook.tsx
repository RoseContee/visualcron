import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelWorkbookOpenWorkbook,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'


const OpenWorkbook: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelWorkbookOpenWorkbook,
        props = act.props,
        [fileName, setFileName] = useState(props.fileName)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['fileName'].includes(updating.which)
                && action.index === selectedAction
            ) {
                resetLayout()
                updatingProperty(null)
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
    }, [props, props.fileName])

    const resetLayout = () => {
        setFileName(props.fileName)
    }

    const onFileNameChange = (value: string) => {
        props.fileName = value
        resetLayout()
    }

    return (
        <div className="input-group">
            <span className="input-group-text me-1">File name:</span>
            <Form property={properties.fileName}
                value={fileName}
                onChange={onFileNameChange}
            />
        </div>
    )
}

export default OpenWorkbook