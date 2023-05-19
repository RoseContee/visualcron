import React, { FC, ReactElement, useEffect, useState } from 'react'
import BlockArea from '../../components/block-area'
import Form from '../../../../form'
import {
    Base, ConditionsIf, IConditionsIfBodyField,
    IDialogProps, IBlockAreaIndex
} from '../../../../../lib/actions'
import store, {
    selectParent, pastingAction
} from '../../../../../store'
import { newActionFromJSON } from '../../../../../lib/utils'

import IconVariables from '../../../../../assets/icons/variables.png'


const If: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ConditionsIf,
        props = act.props,
        [leftOperand, setLeftOperand] = useState(props.leftOperand),
        [operatorType, setOperatorType] = useState(props.operatorType),
        [rightOperand, setRightOperand] = useState(props.rightOperand),
        [valueType, setValueType] = useState(props.valueType),
        [thenActivity, setThenActivity] = useState(props.then),
        [elseActivity, setElseActivity] = useState(props.else),
        [hasChild, setHasChild] = useState(props.then || props.else),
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
                const which = selectedParent.which as IConditionsIfBodyField,
                    where = selectedParent.where as IBlockAreaIndex
                onAddActivity(which, where, newActionFromJSON(copyingAction))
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
        setLeftOperand(props.leftOperand)
        setOperatorType(props.operatorType)
        setRightOperand(props.rightOperand)
        setValueType(props.valueType)
        setThenActivity(props.then)
        setElseActivity(props.else)
        setHasChild(props.then || props.else)
    }

    const onLeftOperandChange = (value: string) => {
        props.leftOperand = value
        act.ForceRendering()
    }

    const onOperatorTypeChange = (value: string) => {
        props.operatorType = value
        act.ForceRendering()
    }

    const onRightOperandChange = (value: string) => {
        props.rightOperand = value
        act.ForceRendering()
    }

    const onValueTypeChange = (value: string) => {
        props.valueType = value
        act.ForceRendering()
    }

    const onContextMenu = (which: IConditionsIfBodyField, where: IBlockAreaIndex) => {
        selectParent({
            guid: action.guid,
            which: which,
            where: where
        })
    }

    const onAddActivity = (which: IConditionsIfBodyField, where: IBlockAreaIndex, activity: Base) => {
        act.AddActivity(which, where, activity)
        act.ForceRendering()
    }

    return (
        <div className="py-2">
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Left operand:</span>
                <Form property={properties.leftOperand}
                    value={leftOperand}
                    onChange={onLeftOperandChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Operator:</span>
                <Form property={properties.operatorType}
                    value={operatorType}
                    onChange={onOperatorTypeChange}
                />
                <div className="input-group-text form-button ms-1 invisible" />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Right operand:</span>
                <Form property={properties.rightOperand}
                    value={rightOperand}
                    onChange={onRightOperandChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Type:</span>
                <Form property={properties.valueType}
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
                        onAdd={(where: IBlockAreaIndex, activity: Base) => {
                            onAddActivity('then', where, activity)
                        }}
                        onContextMenu={(where: IBlockAreaIndex) => {
                            onContextMenu('then', where)
                        }}
                    />
                </div>
                <div className={hasChild ? '' : 'col'}>
                    <p className="text-center m-0">Else:</p>
                    <BlockArea action={act}
                        activity={elseActivity}
                        onAdd={(where: IBlockAreaIndex, activity: Base) => {
                            onAddActivity('else', where, activity)
                        }}
                        onContextMenu={(where: IBlockAreaIndex) => {
                            onContextMenu('else', where)
                        }}
                    />
                </div>
            </div>
        </div>
    )
}

export default If