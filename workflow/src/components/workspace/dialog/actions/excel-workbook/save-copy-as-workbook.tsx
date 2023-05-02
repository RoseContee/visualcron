import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelWorkbookSaveCopyAsWorkbook,
    IViewProps
} from '../../../../../lib/actions'


const SaveCopyAsWorkbook: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as ExcelWorkbookSaveCopyAsWorkbook,
        props = act.props,
        [workbook, setWorkbook] = useState(props.workbook),
        [fileName, setFileName] = useState(props.fileName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.workbook, props.fileName])

    const resetLayout = () => {
        setWorkbook(props.workbook)
        setFileName(props.fileName)
    }

    const onWorkbookChange = (value: string) => {
        props.workbook = value
        act.updated = true
        act.ForceRedering()
    }

    const onFileNameChange = (value: string) => {
        props.fileName = value
        act.updated = true
        act.ForceRedering()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-20">Workbook:</span>
                <Form property={properties.workbook}
                    value={workbook}
                    onChange={onWorkbookChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">File name:</span>
                <Form property={properties.fileName}
                    value={fileName}
                    onChange={onFileNameChange}
                />
            </div>
        </>
    )
}

export default SaveCopyAsWorkbook