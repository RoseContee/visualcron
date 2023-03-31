import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../components/select'
import BlockArea from '../../components/block-area'
import {
    Base, ConditionsIf, IConditionsIfBodyField,
    IBlockAreaIndex
} from '../../../../../lib/control'
import { OPERATORS, TYPES } from '../../../../../lib/constants'

import IconVariables from '../../../../../assets/icons/variables.png'

interface Props {
    control: Base
}

const If: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ConditionsIf,
        data = ctrl.data,
        [leftOp, setLeftOp] = useState(data.leftOp),
        [operator, setOperator] = useState(data.operator),
        [rightOp, setRightOp] = useState(data.rightOp),
        [type, setType] = useState(data.type),
        [thenActivity, setThenActivity] = useState(data.then),
        [elseActivity, setElseActivity] = useState(data.else),
        [hasChild, setHasChild] = useState(data.then || data.else)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data, data.then, data.else])

    const resetLayout = () => {
        setLeftOp(data.leftOp)
        setOperator(data.operator)
        setRightOp(data.rightOp)
        setType(data.type)
        setThenActivity(data.then)
        setElseActivity(data.else)
        setHasChild(data.then || data.else)
    }

    const onLeftOpChange = (value: string) => {
        data.leftOp = value
        resetLayout()
    }

    const onOperatorChange = (value: string) => {
        data.operator = value
        resetLayout()
    }

    const onRightOpChange = (value: string) => {
        data.rightOp = value
        resetLayout()
    }

    const onTypeChange = (value: string) => {
        data.type = value
        resetLayout()
    }

    const onAddActivity = (which: IConditionsIfBodyField, where: IBlockAreaIndex, activity: Base) => {
        ctrl.AddActivity(which, where, activity)
    }

    return (
        <div className="py-2">
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Left operand:</span>
                <input type="text" className="form-control"
                    value={leftOp}
                    onChange={e => onLeftOpChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Operator:</span>
                <Select className="form-control border-0 p-0"
                    options={OPERATORS}
                    value={operator}
                    onChange={onOperatorChange}
                />
                <div className="input-group-text form-button ms-1 invisible" />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Right operand:</span>
                <input type="text" className="form-control"
                    value={rightOp}
                    onChange={e => onRightOpChange(e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Type:</span>
                <Select className="form-control border-0 p-0"
                    options={TYPES}
                    value={type}
                    onChange={onTypeChange}
                />
                <div className="input-group-text form-button ms-1 invisible" />
            </div>
            <div className={hasChild ? 'd-flex' : 'row'}>
                <div className={hasChild ? 'me-2' : 'col'}>
                    <p className="text-center m-0">Then:</p>
                    <BlockArea control={ctrl}
                        activity={thenActivity}
                        onAdd={(where: 0 | 1, activity: Base) => {
                            onAddActivity('then', where, activity)
                        }}
                    />
                </div>
                <div className={hasChild ? '' : 'col'}>
                    <p className="text-center m-0">Else:</p>
                    <BlockArea control={ctrl}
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