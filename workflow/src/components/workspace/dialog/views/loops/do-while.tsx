import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../components/select'
import BlockArea from '../../components/block-area'
import {
    Base, LoopsDoWhile,
    IBlockAreaIndex
} from '../../../../../lib/control'
import { OPERATORS, TYPES } from '../../../../../lib/constants'

import IconVariables from '../../../../../assets/icons/variables.png'

interface Props {
    control: Base
}

const DoWhile: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as LoopsDoWhile,
        data = ctrl.data,
        [bodyActivity, setBodyActivity] = useState(data.body),
        [leftOp, setLeftOp] = useState(data.leftOp),
        [operator, setOperator] = useState(data.operator),
        [rightOp, setRightOp] = useState(data.rightOp),
        [type, setType] = useState(data.type)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data, data.body])

    const resetLayout = () => {
        setBodyActivity(data.body)
        setLeftOp(data.leftOp)
        setOperator(data.operator)
        setRightOp(data.rightOp)
        setType(data.type)
    }

    const onAddActivity = (where: IBlockAreaIndex, activity: Base) => {
        ctrl.AddActivity(where, activity)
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

    return (
        <div className="py-2">
            <p className="mb-0">Body:</p>
            <BlockArea control={ctrl}
                className="mb-2"
                placeholder="Drop Sequence Here"
                activity={bodyActivity}
                onAdd={onAddActivity}
            />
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
            <div className="input-group">
                <span className="input-group-text w-35">Type:</span>
                <Select className="form-control border-0 p-0"
                    options={TYPES}
                    value={type}
                    onChange={onTypeChange}
                />
                <div className="input-group-text form-button ms-1 invisible" />
            </div>
        </div>
    )
}
export default DoWhile