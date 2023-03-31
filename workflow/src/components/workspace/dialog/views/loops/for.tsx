import React, { FC, ReactElement, useEffect, useState } from 'react'
import BlockArea from '../../components/block-area'
import {
    Base, LoopsFor,
    IBlockAreaIndex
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

    const onXChange = (value: number) => {
        data.x = value
        resetLayout()
    }

    const onYChange = (value: number) => {
        data.y = value
        resetLayout()
    }

    const onStepChange = (value: number) => {
        data.step = value
        resetLayout()
    }

    const onAddActivity = (where: IBlockAreaIndex, activity: Base) => {
        ctrl.AddActivity(where, activity)
    }

    return (
        <div className="py-2">
            <div className="row">
                <div className="col-6">
                    <div className="input-group mb-2">
                        <span className="input-group-text w-20">For X:</span>
                        <input type="number" className="form-control"
                            value={x}
                            onChange={e => onXChange(+e.target.value)}
                        />
                        <div className="input-group-text form-button ms-1">
                            <img src={IconVariables} className="icon" alt="Variables" />
                        </div>
                    </div>
                </div>
                <div className="col-6">
                    <div className="input-group mb-2">
                        <span className="input-group-text w-20">For Y:</span>
                        <input type="number" className="form-control"
                            value={y}
                            onChange={e => onYChange(+e.target.value)}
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
                        <input type="number" className="form-control"
                            value={step}
                            onChange={e => onStepChange(+e.target.value)}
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