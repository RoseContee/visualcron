import React, { FC, ReactElement, useEffect, useState } from 'react'
import BlockArea from '../../components/block-area'
import Form from '../../../../form'
import {
    Base, ConditionsIf, IConditionsIfBodyField,
    IDialogProps, IBlockAreaIndex
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const If: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ConditionsIf,
        props = act.props,
        [leftOperand, setLeftOperand] = useState(props.leftOperand),
        [operatorType, setOperatorType] = useState(props.operatorType),
        [rightOperand, setRightOperand] = useState(props.rightOperand),
        [valueType, setValueType] = useState(props.valueType),
        [thenActivity, setThenActivity] = useState(props.then),
        [elseActivity, setElseActivity] = useState(props.else),
        [hasChild, setHasChild] = useState(props.then || props.else)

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
        props.then, props.else
    ])

    const resetLayout = () => {
        setLeftOperand(props.leftOperand)
        setOperatorType(props.operatorType)
        setRightOperand(props.rightOperand)
        setValueType(props.valueType)
        setThenActivity(props.then)
        setElseActivity(props.else)
        setHasChild(props.then || props.else)
    }

    const onLeftOperandChange = (value: string) => {
        props.leftOperand = value
        resetLayout()
        updatingProperty({
            where: 'flow',
            which: 'leftOperand'
        })
    }

    const onOperatorTypeChange = (value: string) => {
        props.operatorType = value
        resetLayout()
        updatingProperty({
            where: 'flow',
            which: 'operatorType'
        })
    }

    const onRightOperandChange = (value: string) => {
        props.rightOperand = value
        resetLayout()
        updatingProperty({
            where: 'flow',
            which: 'rightOperand'
        })
    }

    const onValueTypeChange = (value: string) => {
        props.valueType = value
        resetLayout()
        updatingProperty({
            where: 'flow',
            which: 'valueType'
        })
    }

    const onAddActivity = (which: IConditionsIfBodyField, where: IBlockAreaIndex, activity: Base) => {
        act.AddActivity(which, where, activity)
    }

    return (
        <div className="py-2">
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
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Type:</span>
                <Form property={properties.valueType}
                    value={valueType}
                    onChange={onValueTypeChange}
                />
                <div className="input-group-text form-button ms-1 invisible" />
            </div>
            <div className={hasChild ? 'd-flex' : 'row'}>
                <div className={hasChild ? 'me-2' : 'col'}>
                    <p className="text-center m-0">Then:</p>
                    <BlockArea action={act}
                        activity={thenActivity}
                        onAdd={(where: 0 | 1, activity: Base) => {
                            onAddActivity('then', where, activity)
                        }}
                    />
                </div>
                <div className={hasChild ? '' : 'col'}>
                    <p className="text-center m-0">Else:</p>
                    <BlockArea action={act}
                        activity={elseActivity}
                        onAdd={(where: 0 | 1, activity: Base) => {
                            onAddActivity('else', where, activity)
                        }}
                    />
                </div>
            </div>
        </div>
    )
}

export default If