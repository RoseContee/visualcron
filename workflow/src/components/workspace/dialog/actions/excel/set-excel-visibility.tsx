import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelSetExcelVisibility,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const SetExcelVisibility: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelSetExcelVisibility,
        props = act.props,
        [isVisible, setIsVisible] = useState(props.isVisible),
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
        setIsVisible(props.isVisible)
    }

    const onIsVisibleChange = (value: boolean) => {
        props.isVisible = value
        act.ForceRendering()
    }

    return (
        <div>
            <label className="form-check">
                <span className="form-check-label me-1">Is visible:</span>
                <Form property={properties.isVisible}
                    value={isVisible}
                    onChange={onIsVisibleChange}
                />
            </label>
        </div>
    )
}

export default SetExcelVisibility