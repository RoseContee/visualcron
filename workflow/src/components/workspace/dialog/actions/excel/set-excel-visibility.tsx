import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelSetExcelVisibility,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'


const SetExcelVisibility: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelSetExcelVisibility,
        props = act.props,
        [isVisible, setIsVisible] = useState(props.isVisible)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['isVisible'].includes(updating.which)
                && action.index === selectedAction
            ) {
                resetLayout()
                updatingProperty(null)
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
    }, [props, props.isVisible])

    const resetLayout = () => {
        setIsVisible(props.isVisible)
    }

    const onIsVisibleChange = (value: boolean) => {
        props.isVisible = value
        resetLayout()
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