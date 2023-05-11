import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelWorkbookGetInfoWorkbook,
    IDialogProps
} from '../../../../../lib/actions'
import store, { setUpdatingProperty } from '../../../../../store'


const GetInfoWorkbook: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelWorkbookGetInfoWorkbook,
        props = act.props,
        [workbook, setWorkbook] = useState(props.workbook),
        [info, setInfo] = useState(props.info),
        [variableType, setVariableType] = useState(props.variableType),
        [variableName, setVariableName] = useState(props.variableName)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selected = store.getState().actions.selected,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['workbook', 'info', 'variableType', 'variableName'].includes(updating.which)
                && action.index === selected
            ) {
                resetLayout()
                setUpdatingProperty(null)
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
    }, [
        props, props.workbook, props.info,
        props.variableType, props.variableName
    ])

    const resetLayout = () => {
        setWorkbook(props.workbook)
        setInfo(props.info)
        setVariableType(props.variableType)
        setVariableName(props.variableName)
    }

    const onWorkbookChange = (value: string) => {
        props.workbook = value
        resetLayout()
        act.ForceRedering()
    }

    const onInfoChange = (value: string) => {
        props.info = value
        resetLayout()
    }

    const onVariableTypeChange = (value: string) => {
        props.variableType = value
        resetLayout()
    }

    const onVariableNameChange = (value: string) => {
        props.variableName = value
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Workbook:</span>
                <Form property={properties.workbook}
                    value={workbook}
                    onChange={onWorkbookChange}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Info:</span>
                <Form property={properties.info}
                    value={info}
                    onChange={onInfoChange}
                />
                <div className="input-group-text form-button px-1 ms-1">
                    Select
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Variable type:</span>
                <Form property={properties.variableType}
                    value={variableType}
                    onChange={onVariableTypeChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">Variable:</span>
                <Form property={properties.variableName}
                    value={variableName}
                    onChange={onVariableNameChange}
                />
            </div>
        </>
    )
}

export default GetInfoWorkbook