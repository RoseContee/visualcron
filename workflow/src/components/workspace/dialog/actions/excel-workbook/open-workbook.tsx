import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelWorkbookOpenWorkbook,
    IViewProps
} from '../../../../../lib/actions'


const OpenWorkbook: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as ExcelWorkbookOpenWorkbook,
        props = act.props,
        [fileName, setFileName] = useState(props.fileName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.fileName])

    const resetLayout = () => {
        setFileName(props.fileName)
    }

    const onFileNameChange = (value: string) => {
        props.fileName = value
        act.updated = true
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