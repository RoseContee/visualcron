import React, { FC, ReactElement, useEffect, useState } from 'react'
import BlockArea from '../../components/block-area'
import {
    Base, LoopsFor, ILoopsForValueField
} from '../../../../../lib/control'

import IconVariables from '../../../../../assets/icons/variables.png'

interface Props {
    control: Base
}

const For: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as LoopsFor,
        data = ctrl.data,
        [x, setX] = useState(data.x),
        [y, setY] = useState(data.y),
        [step, setStep] = useState(data.step),
        [bodyActivity, setBodyActivity] = useState(data.body)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data, data.body])

    const resetLayout = () => {
        setX(data.x)
        setY(data.y)
        setStep(data.step)
        setBodyActivity(data.body)
    }

    const onValueChange = (which: ILoopsForValueField, value: string) => {
        ctrl.UpdateValue(which, value)
        resetLayout()
    }

    const onAddActivity = (where: number, activity: Base) => {
        ctrl.AddActivity(null, where, activity)
    }

    return (
        <div className="py-2">
            <div className="row">
                <div className="col-6">
                    <div className="input-group mb-2">
                        <span className="input-group-text w-20">For X:</span>
                        <input type="text" className="form-control"
                            value={x}
                            onChange={e => onValueChange('x', e.target.value)}
                        />
                        <div className="input-group-text form-button ms-1">
                            <img src={IconVariables} className="icon" alt="Variables" />
                        </div>
                    </div>
                </div>
                <div className="col-6">
                    <div className="input-group mb-2">
                        <span className="input-group-text w-20">For Y:</span>
                        <input type="text" className="form-control"
                            value={y}
                            onChange={e => onValueChange('y', e.target.value)}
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
                        <span className="input-group-text w-20">Step:</span>
                        <input type="text" className="form-control"
                            value={step}
                            onChange={e => onValueChange('step', e.target.value)}
                        />
                        <div className="input-group-text form-button ms-1">
                            <img src={IconVariables} className="icon" alt="Variables" />
                        </div>
                    </div>
                </div>
            </div>
            <p className="mb-0">Body:</p>
            <BlockArea control={ctrl}
                placeholder="Drop Sequence Here"
                activity={bodyActivity}
                onAdd={onAddActivity}
            />
        </div>
    )
}
export default For