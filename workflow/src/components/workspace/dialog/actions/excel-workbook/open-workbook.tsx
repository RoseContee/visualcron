import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelWorkbookOpenWorkbook,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const OpenWorkbook: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelWorkbookOpenWorkbook,
        props = act.props,
        [fileName, setFileName] = useState(props.fileName),
        [rendering, setRendering] = useState(0)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setRendering(store.getState().actions.rendering)
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setFileName(props.fileName)
    }

    const onFileNameChange = (value: string) => {
        props.fileName = value
        act.ForceRendering()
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