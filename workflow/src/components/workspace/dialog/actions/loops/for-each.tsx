import React, { FC, ReactElement, useEffect, useState } from 'react'
import BlockArea from '../../components/block-area'
import Form from '../../../../form'
import {
    Base, LoopsForEach,
    IDialogProps, IBlockAreaIndex
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const ForEach: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as LoopsForEach,
        props = act.props,
        [values, setValues] = useState(props.values),
        [column, setColumn] = useState(props.column),
        [fieldSeparator, setFieldSeparator] = useState(props.fieldSeparator),
        [textQualifier, setTextQualifier] = useState(props.textQualifier),
        [lineBreak, setLineBreak] = useState(props.lineBreak),
        [startRow, setStartRow] = useState(props.startRow),
        [bodyActivity, setBodyActivity] = useState(props.body)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['values', 'column', 'fieldSeparator', 'textQualifier', 'lineBreak', 'startRow'].includes(updating.which)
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
    }, [
        props, props.values, props.column, props.fieldSeparator,
        props.textQualifier, props.lineBreak, props.startRow,
        props.body
    ])

    const resetLayout = () => {
        setValues(props.values)
        setColumn(props.column)
        setFieldSeparator(props.fieldSeparator)
        setTextQualifier(props.textQualifier)
        setLineBreak(props.lineBreak)
        setStartRow(props.startRow)
        setBodyActivity(props.body)
    }

    const onValuesChange = (value: string) => {
        props.values = value
        resetLayout()
    }

    const onColumnChange = (value: number) => {
        props.column = value
        resetLayout()
    }

    const onFieldSeparatorChange = (value: string) => {
        props.fieldSeparator = value
        resetLayout()
    }

    const onTextQualifierChange = (value: string) => {
        props.textQualifier = value
        resetLayout()
    }

    const onLineBreakChange = (value: string) => {
        props.lineBreak = value
        resetLayout()
    }

    const onStartRowChange = (value: number) => {
        props.startRow = value
        resetLayout()
    }

    const onAddActivity = (where: IBlockAreaIndex, activity: Base) => {
        act.AddActivity(where, activity)
    }
    
    return (
        <div className="py-2">
            <div className="row">
                <div className="col-6">
                    <div className="input-group mb-2">
                        <span className="input-group-text w-40">For each row x in:</span>
                        <Form property={properties.values}
                            value={values}
                            onChange={onValuesChange}
                        />
                        <div className="input-group-text form-button ms-1">
                            <img src={IconVariables} className="icon" alt="Variables" />
                        </div>
                    </div>
                </div>
                <div className="col-6">
                    <div className="input-group mb-2">
                        <div className="input-group-text w-40">Use column:</div>
                        <Form property={properties.column}
                            value={column}
                            onChange={onColumnChange}
                        />
                        <div className="input-group-text form-button ms-1 invisible" />
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-6">
                    <div className="input-group mb-2">
                        <span className="input-group-text w-40">Field separator:</span>
                        <Form property={properties.fieldSeparator}
                            value={fieldSeparator}
                            onChange={onFieldSeparatorChange}
                        />
                        <div className="input-group-text form-button ms-1 invisible" />
                    </div>
                </div>
                <div className="col-6">
                    <div className="input-group mb-2">
                        <div className="input-group-text w-40">Text qualifier:</div>
                        <Form property={properties.textQualifier}
                            value={textQualifier}
                            onChange={onTextQualifierChange}
                        />
                        <div className="input-group-text form-button ms-1">
                            <img src={IconVariables} className="icon" alt="Variables" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-6">
                    <div className="input-group mb-2">
                        <span className="input-group-text w-40">Line break:</span>
                        <Form property={properties.lineBreak}
                            value={lineBreak}
                            onChange={onLineBreakChange}
                        />
                        <div className="input-group-text form-button ms-1 invisible" />
                    </div>
                </div>
                <div className="col-6">
                    <div className="input-group mb-2">
                        <div className="input-group-text w-40">Start row:</div>
                        <Form property={properties.startRow}
                            value={startRow}
                            onChange={onStartRowChange}
                        />
                        <div className="input-group-text form-button ms-1">
                            <img src={IconVariables} className="icon" alt="Variables" />
                        </div>
                    </div>
                </div>
            </div>
            <p className="mb-0">Body:</p>
            <BlockArea action={act}
                placeholder="Drop Sequence Here"
                activity={bodyActivity}
                onAdd={onAddActivity}
            />
        </div>
    )
}

export default ForEach