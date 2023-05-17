import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelWorkbookUnfreezeWorkbookPanes,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const UnfreezeWorkbookPanes: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelWorkbookUnfreezeWorkbookPanes,
        props = act.props,
        [workbook, setWorkbook] = useState(props.workbook),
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
    }

    const onWorkbookChange = (value: string) => {
        props.workbook = value
        act.ForceRendering()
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