import React, { FC, ReactElement, useEffect, useState } from 'react'
import BlockArea from '../../components/block-area'
import Form from '../../../../form'
import {
    Base, LoopsDoWhile,
    IDialogProps, IBlockAreaIndex
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const DoWhile: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as LoopsDoWhile,
        props = act.props,
        [bodyActivity, setBodyActivity] = useState(props.body),
        [leftOperand, setLeftOperand] = useState(props.leftOperand),
        [operatorType, setOperatorType] = useState(props.operatorType),
        [rightOperand, setRightOperand] = useState(props.rightOperand),
        [valueType, setValueType] = useState(props.valueType)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['leftOperand', 'operatorType', 'rightOperand', 'valueType'].includes(updating.which)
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
        props, props.leftOperand, props.operatorType,
        props.rightOperand, props.valueType,
        props.body
    ])

    const resetLayout = () => {
        setBodyActivity(props.body)
        setLeftOperand(props.leftOperand)
        setOperatorType(props.operatorType)
        setRightOperand(props.rightOperand)
        setValueType(props.valueType)
    }

    const onAddActivity = (where: IBlockAreaIndex, activity: Base) => {
        act.AddActivity(where, activity)
    }

    const onLeftOperandChange = (value: string) => {
        props.leftOperand = value
        resetLayout()
    }

    const onOperatorTypeChange = (value: string) => {
        props.operatorType = value
        resetLayout()
    }

    const onRightOperandChange = (value: string) => {
        props.rightOperand = value
        resetLayout()
    }

    const onValueTypeChange = (value: string) => {
        props.valueType = value
        resetLayout()
    }

    return (
        <div className="py-2">
            <p className="mb-0">Body:</p>
            <BlockArea action={act}
                className="mb-2"
                placeholder="Drop Sequence Here"
                activity={bodyActivity}
                onAdd={onAddActivity}
            />
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Left operand:</span>
                <Form property={properties.leftOperand}
                    value={leftOperand}
                    onChange={onLeftOperandChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Operator:</span>
                <Form property={properties.operatorType}
                    value={operatorType}
                    onChange={onOperatorTypeChange}
                />
                <div className="input-group-text form-button ms-1 invisible" />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Right operand:</span>
                <Form property={properties.rightOperand}
                    value={rightOperand}
                    onChange={onRightOperandChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-35">Type:</span>
                <Form property={properties.valueType}
                    value={valueType}
                    onChange={onValueTypeChange}
                />
                <div className="input-group-text form-button ms-1 invisible" />
            </div>
        </div>
    )
}

export default DoWhile