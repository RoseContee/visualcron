import React, { FC, ReactElement, useEffect, useState } from 'react'
import BlockArea from '../../components/block-area'
import Form from '../../../../form'
import {
    Base, LoopsDoWhile,
    IDialogProps, IBlockAreaIndex
} from '../../../../../lib/actions'
import store, {
    selectParent, pastingAction
} from '../../../../../store'
import { newActionFromJSON } from '../../../../../lib/utils'

import IconVariables from '../../../../../assets/icons/variables.png'


const DoWhile: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as LoopsDoWhile,
        props = act.props,
        [bodyActivity, setBodyActivity] = useState(props.body),
        [leftOperand, setLeftOperand] = useState(props.leftOperand),
        [operatorType, setOperatorType] = useState(props.operatorType),
        [rightOperand, setRightOperand] = useState(props.rightOperand),
        [valueType, setValueType] = useState(props.valueType),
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
        setBodyActivity(props.body)
        setLeftOperand(props.leftOperand)
        setOperatorType(props.operatorType)
        setRightOperand(props.rightOperand)
        setValueType(props.valueType)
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

    return (
        <div className="py-2">
            <p className="mb-0">Body:</p>
            <BlockArea action={act}
                className="mb-2"
                placeholder="Drop Sequence Here"
                activity={bodyActivity}
                onAdd={onAddActivity}
                onContextMenu={onContextMenu}
            />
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
            <div className="input-group">
                <span className="input-group-text w-35">Type:</span>
                <Form property={properties.valueType}
                    value={valueType}
                    onChange={onValueTypeChange}
                />
                <div className="input-group-text form-button ms-1 invisible" />
            </div>
        </div>
    )
}

export default DoWhile