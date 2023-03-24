import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../components/select'
import BlockArea from '../../components/block-area'
import { BaseClass } from '../../../../../lib/control'
import { OPERATORS, TYPES } from '../../../../../lib/constants'

import IconVariables from '../../../../../assets/images/icons/variables.png'

interface Props {
    control: BaseClass
}

const If: FC<Props> = ({ control }: Props): ReactElement => {
    const data = control.data,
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

    const onValueChange = (which: string, value: string) => {
        control.UpdateValue(which, value)
        resetLayout()
    }

    const onAddActivity = (which: string, where: number, activity: BaseClass) => {
        control.AddActivity(which, where, activity)
    }

    return (
        <div className="py-2">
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
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Type:</span>
                <Select className="form-control border-0 p-0"
                    options={TYPES}
                    value={type}
                    onChange={(value: string) => onValueChange('type', value)}
                />
                <div className="input-group-text form-button ms-1 invisible" />
            </div>
            <div className={hasChild ? 'd-flex' : 'row'}>
                <div className={hasChild ? 'me-2' : 'col'}>
                    <p className="text-center m-0">Then:</p>
                    <BlockArea control={control}
                        activity={thenActivity}
                        onAdd={(where: number, activity: BaseClass) => onAddActivity('then', where, activity)}
                    />
                </div>
                <div className={hasChild ? '' : 'col'}>
                    <p className="text-center m-0">Else:</p>
                    <BlockArea control={control}
                        activity={elseActivity}
                        onAdd={(where: number, activity: BaseClass) => onAddActivity('else', where, activity)}
                    />
                </div>
            </div>
        </div>
    )
}
export default If