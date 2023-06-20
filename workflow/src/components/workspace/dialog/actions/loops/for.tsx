import React, { FC, ReactElement, useEffect, useState } from 'react'
import BlockArea from '../../components/block-area'
import Form from '../../../../form'
import {
    Base, LoopsFor,
    IDialogProps, IBlockAreaIndex
} from '../../../../../lib/actions'
import store, {
    selectParent, pastingAction
} from '../../../../../store'
import { newActionFromJSON } from '../../../../../lib/utils'

import IconVariables from '../../../../../assets/icons/variables.png'


const For: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as LoopsFor,
        props = act.props,
        [from, setFrom] = useState(props.from),
        [to, setTo] = useState(props.to),
        [step, setStep] = useState(props.step),
        [bodyActivity, setBodyActivity] = useState(props.body),
        [rendering, setRendering] = useState(0)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setRendering(store.getState().actions.rendering)
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedParent = store.getState().actions.selectedParent,
                copyingAction = JSON.parse(JSON.stringify(store.getState().actions.copyingAction))
            if (store.getState().actions.pastingAction
                && selectedParent
                && selectedParent.guid === action.guid
                && copyingAction
            ) {
                pastingAction(false)
                const where = selectedParent.where as IBlockAreaIndex
                onAddActivity(where, newActionFromJSON(copyingAction))
            }
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [action])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setFrom(props.from)
        setTo(props.to)
        setStep(props.step)
        setBodyActivity(props.body)
    }

    const onFromChange = (value: string) => {
        props.from = value
        act.ForceRendering()
    }

    const onToChange = (value: string) => {
        props.to = value
        act.ForceRendering()
    }

    const onStepChange = (value: string) => {
        props.step = value
        act.ForceRendering()
    }

    const onContextMenu = (where: IBlockAreaIndex) => {
        selectParent({
            guid: action.guid,
            where: where
        })
    }

    const onAddActivity = (where: IBlockAreaIndex, activity: Base) => {
        act.AddActivity(where, activity)
        act.ForceRendering()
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
                onContextMenu={onContextMenu}
            />
        </div>
    )
}

export default For