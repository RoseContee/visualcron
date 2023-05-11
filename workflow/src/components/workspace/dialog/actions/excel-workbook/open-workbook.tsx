import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelWorkbookOpenWorkbook,
    IDialogProps
} from '../../../../../lib/actions'
import store, { setUpdatingProperty } from '../../../../../store'


const OpenWorkbook: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelWorkbookOpenWorkbook,
        props = act.props,
        [fileName, setFileName] = useState(props.fileName)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selected = store.getState().actions.selected,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['fileName'].includes(updating.which)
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
    }, [props, props.fileName])

    const resetLayout = () => {
        setFileName(props.fileName)
    }

    const onFileNameChange = (value: string) => {
        props.fileName = value
        resetLayout()
        act.ForceRedering()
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