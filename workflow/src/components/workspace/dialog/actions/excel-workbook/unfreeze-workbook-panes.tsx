import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelWorkbookUnfreezeWorkbookPanes,
    IViewProps
} from '../../../../../lib/actions'


const UnfreezeWorkbookPanes: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as ExcelWorkbookUnfreezeWorkbookPanes,
        props = act.props,
        [workbook, setWorkbook] = useState(props.workbook)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.workbook])

    const resetLayout = () => {
        setWorkbook(props.workbook)
    }

    const onWorkbookChange = (value: string) => {
        props.workbook = value
        act.updated = true
        act.ForceRedering()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group">
                <span className="input-group-text me-1">Workbook:</span>
                <Form property={properties.workbook}
                    value={workbook}
                    onChange={onWorkbookChange}
                />
            </div>
        </>
    )
}

export default UnfreezeWorkbookPanes