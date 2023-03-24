import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../components/select'
import BlockArea from '../../components/block-area'
import { BaseClass } from '../../../../../lib/control'
import { OPERATORS, TYPES } from '../../../../../lib/constants'

import IconVariables from '../../../../../assets/images/icons/variables.png'

interface Props {
    control: BaseClass
}

const DoWhile: FC<Props> = ({ control }: Props): ReactElement => {
    const data = control.data,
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

    const onAddActivity = (where: number, activity: BaseClass) => {
        control.AddActivity(where, null, activity)
    }

    const onValueChange = (which: string, value: string) => {
        control.UpdateValue(which, value)
        resetLayout()
    }

    return (
        <div className="py-2">
            <p className="mb-0">Body:</p>
            <BlockArea control={control}
                className="mb-2"
                placeholder="Drop Sequence Here"
                activity={bodyActivity}
                onAdd={onAddActivity}
            />
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Left operand:</span>
                <input type="text" className="form-control"
                    value={leftOp}
                    onChange={e => onValueChange('leftOp', e.target.value)}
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
                    onChange={(value: string) => onValueChange('operator', value)}
                />
                <div className="input-group-text form-button ms-1 invisible" />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Right operand:</span>
                <input type="text" className="form-control"
                    value={rightOp}
                    onChange={e => onValueChange('rightOp', e.target.value)}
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
                    onChange={(value: string) => onValueChange('type', value)}
                />
                <div className="input-group-text form-button ms-1 invisible" />
            </div>
        </div>
    )
}
export default DoWhile