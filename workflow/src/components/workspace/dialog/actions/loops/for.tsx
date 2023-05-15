import React, { FC, ReactElement, useEffect, useState } from 'react'
import BlockArea from '../../components/block-area'
import Form from '../../../../form'
import {
    Base, LoopsFor,
    IDialogProps, IBlockAreaIndex
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const For: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as LoopsFor,
        props = act.props,
        [from, setFrom] = useState(props.from),
        [to, setTo] = useState(props.to),
        [step, setStep] = useState(props.step),
        [bodyActivity, setBodyActivity] = useState(props.body)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['from', 'to', 'step'].includes(updating.which)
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
        props, props.from, props.to, props.step,
        props.body
    ])

    const resetLayout = () => {
        setFrom(props.from)
        setTo(props.to)
        setStep(props.step)
        setBodyActivity(props.body)
    }

    const onFromChange = (value: number) => {
        props.from = value
        resetLayout()
    }

    const onToChange = (value: number) => {
        props.to = value
        resetLayout()
    }

    const onStepChange = (value: number) => {
        props.step = value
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
                        <Form property={properties.from}
                            value={from}
                            onChange={onFromChange}
                        />
                        <div className="input-group-text form-button ms-1">
                            <img src={IconVariables} className="icon" alt="Variables" />
                        </div>
                    </div>
                </div>
                <div className="col-6">
                    <div className="input-group mb-2">
                        <span className="input-group-text w-20">For Y:</span>
                        <Form property={properties.to}
                            value={to}
                            onChange={onToChange}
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
                        <Form property={properties.step}
                            value={step}
                            onChange={onStepChange}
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