import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelWorkbookUnprotectWorkbook,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const UnprotectWorkbook: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelWorkbookUnprotectWorkbook,
        props = act.props,
        [workbook, setWorkbook] = useState(props.workbook),
        [password, setPassword] = useState(props.password),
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
        setWorkbook(props.workbook)
        setPassword(props.password)
    }

    const onWorkbookChange = (value: string) => {
        props.workbook = value
        act.ForceRendering()
    }

    const onPasswordChange = (value: string) => {
        props.password = value
        act.ForceRendering()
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