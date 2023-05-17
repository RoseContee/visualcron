import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelSetExcelInteractivity,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const SetExcelInteractivity: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelSetExcelInteractivity,
        props = act.props,
        [isInteractive, setIsInteractive] = useState(props.isInteractive),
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
        setIsInteractive(props.isInteractive)
    }

    const onIsInteractiveChange = (value: boolean) => {
        props.isInteractive = value
        act.ForceRendering()
    }

    return (
        <div>
            <label className="form-check">
                <span className="form-check-label me-1">Is interactive:</span>
                <Form property={properties.isInteractive}
                    value={isInteractive}
                    onChange={onIsInteractiveChange}
                />
            </label>
        </div>
    )
}

export default SetExcelInteractivity