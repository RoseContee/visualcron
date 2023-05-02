import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelWorkbookUnprotectWorkbook,
    IViewProps
} from '../../../../../lib/actions'


const UnprotectWorkbook: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as ExcelWorkbookUnprotectWorkbook,
        props = act.props,
        [workbook, setWorkbook] = useState(props.workbook),
        [password, setPassword] = useState(props.password)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.workbook, props.password])

    const resetLayout = () => {
        setWorkbook(props.workbook)
        setPassword(props.password)
    }

    const onWorkbookChange = (value: string) => {
        props.workbook = value
        act.updated = true
        act.ForceRedering()
    }

    const onPasswordChange = (value: string) => {
        props.password = value
        act.updated = true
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
                <span className="input-group-text w-20">Password:</span>
                <Form property={properties.password}
                    value={password}
                    onChange={onPasswordChange}
                />
            </div>
        </>
    )
}

export default UnprotectWorkbook