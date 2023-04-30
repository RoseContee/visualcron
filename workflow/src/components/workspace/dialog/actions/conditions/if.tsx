import React, { FC, ReactElement, useEffect, useState } from 'react'
import BlockArea from '../../components/block-area'
import { String, Select } from '../../../../form'
import {
    Base, ConditionsIf, IConditionsIfBodyField,
    IViewProps, IBlockAreaIndex
} from '../../../../../lib/actions'
import { OPERATORS, TYPES } from '../../../../../lib/constants'

import IconVariables from '../../../../../assets/icons/variables.png'


const If: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ConditionsIf,
        data = act.data,
        [leftOperand, setLeftOperand] = useState(data.leftOperand),
        [operatorType, setOperatorType] = useState(data.operatorType),
        [rightOperand, setRightOperand] = useState(data.rightOperand),
        [valueType, setValueType] = useState(data.valueType),
        [thenActivity, setThenActivity] = useState(data.then),
        [elseActivity, setElseActivity] = useState(data.else),
        [hasChild, setHasChild] = useState(data.then || data.else)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data, data.then, data.else])

    const resetLayout = () => {
        setLeftOperand(data.leftOperand)
        setOperatorType(data.operatorType)
        setRightOperand(data.rightOperand)
        setValueType(data.valueType)
        setThenActivity(data.then)
        setElseActivity(data.else)
        setHasChild(data.then || data.else)
    }

    const onLeftOperandChange = (value: string) => {
        data.leftOperand = value
        resetLayout()
    }

    const onOperatorTypeChange = (value: string) => {
        data.operatorType = value
        action.updated = true
        resetLayout()
    }

    const onRightOperandChange = (value: string) => {
        data.rightOperand = value
        resetLayout()
    }

    const onValueTypeChange = (value: string) => {
        data.valueType = value
        resetLayout()
    }

    const onAddActivity = (which: IConditionsIfBodyField, where: IBlockAreaIndex, activity: Base) => {
        act.AddActivity(which, where, activity)
    }

    return (
        <div className="py-2">
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Left operand:</span>
                <String value={leftOperand}
                    onChange={onLeftOperandChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Operator:</span>
                <Select className="form-control border-0 p-0"
                    options={OPERATORS}
                    value={operatorType}
                    onChange={onOperatorTypeChange}
                />
                <div className="input-group-text form-button ms-1 invisible" />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Right operand:</span>
                <String value={rightOperand}
                    onChange={onRightOperandChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Type:</span>
                <Select className="form-control border-0 p-0"
                    options={TYPES}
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