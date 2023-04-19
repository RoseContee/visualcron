import React, { FC, ReactElement, useEffect, useState } from 'react'
import BlockArea from '../../components/block-area'
import {
    Base, LoopsFor,
    IViewProps, IBlockAreaIndex
} from '../../../../../lib/actions'

import IconVariables from '../../../../../assets/icons/variables.png'


const For: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as LoopsFor,
        data = act.data,
        [from, setFrom] = useState(data.from),
        [to, setTo] = useState(data.to),
        [step, setStep] = useState(data.step),
        [bodyActivity, setBodyActivity] = useState(data.body)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data, data.body])

    const resetLayout = () => {
        setFrom(data.from)
        setTo(data.to)
        setStep(data.step)
        setBodyActivity(data.body)
    }

    const onFromChange = (value: number) => {
        data.from = value
        resetLayout()
    }

    const onToChange = (value: number) => {
        data.to = value
        resetLayout()
    }

    const onStepChange = (value: number) => {
        data.step = value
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
                        <span className="input-group-text w-20">For X:</span>
                        <input type="number" className="form-control"
                            value={from}
                            onChange={e => onFromChange(+e.target.value)}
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
                            value={to}
                            onChange={e => onToChange(+e.target.value)}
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
            <BlockArea action={act}
                placeholder="Drop Sequence Here"
                activity={bodyActivity}
                onAdd={onAddActivity}
            />
        </div>
    )
}

export default For