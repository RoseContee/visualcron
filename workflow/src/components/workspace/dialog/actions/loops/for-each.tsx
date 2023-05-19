import React, { FC, ReactElement, useEffect, useState } from 'react'
import BlockArea from '../../components/block-area'
import Form from '../../../../form'
import {
    Base, LoopsForEach,
    IDialogProps, IBlockAreaIndex
} from '../../../../../lib/actions'
import store, {
    selectParent, pastingAction
} from '../../../../../store'
import { newActionFromJSON } from '../../../../../lib/utils'

import IconVariables from '../../../../../assets/icons/variables.png'


const ForEach: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as LoopsForEach,
        props = act.props,
        [values, setValues] = useState(props.values),
        [column, setColumn] = useState(props.column),
        [fieldSeparator, setFieldSeparator] = useState(props.fieldSeparator),
        [textQualifier, setTextQualifier] = useState(props.textQualifier),
        [lineBreak, setLineBreak] = useState(props.lineBreak),
        [startRow, setStartRow] = useState(props.startRow),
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
        setValues(props.values)
        setColumn(props.column)
        setFieldSeparator(props.fieldSeparator)
        setTextQualifier(props.textQualifier)
        setLineBreak(props.lineBreak)
        setStartRow(props.startRow)
        setBodyActivity(props.body)
    }

    const onValuesChange = (value: string) => {
        props.values = value
        act.ForceRendering()
    }

    const onColumnChange = (value: string) => {
        props.column = value
        act.ForceRendering()
    }

    const onFieldSeparatorChange = (value: string) => {
        props.fieldSeparator = value
        act.ForceRendering()
    }

    const onTextQualifierChange = (value: string) => {
        props.textQualifier = value
        act.ForceRendering()
    }

    const onLineBreakChange = (value: string) => {
        props.lineBreak = value
        act.ForceRendering()
    }

    const onStartRowChange = (value: string) => {
        props.startRow = value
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
                        <span className="input-group-text w-40">For each row x in:</span>
                        <Form property={properties.values}
                            value={values}
                            onChange={onValuesChange}
                        />
                        <div className="input-group-text form-button ms-1">
                            <img src={IconVariables} className="icon" alt="Variables" />
                        </div>
                    </div>
                </div>
                <div className="col-6">
                    <div className="input-group mb-2">
                        <div className="input-group-text w-40">Use column:</div>
                        <Form property={properties.column}
                            value={column}
                            onChange={onColumnChange}
                        />
                        <div className="input-group-text form-button ms-1 invisible" />
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-6">
                    <div className="input-group mb-2">
                        <span className="input-group-text w-40">Field separator:</span>
                        <Form property={properties.fieldSeparator}
                            value={fieldSeparator}
                            onChange={onFieldSeparatorChange}
                        />
                        <div className="input-group-text form-button ms-1 invisible" />
                    </div>
                </div>
                <div className="col-6">
                    <div className="input-group mb-2">
                        <div className="input-group-text w-40">Text qualifier:</div>
                        <Form property={properties.textQualifier}
                            value={textQualifier}
                            onChange={onTextQualifierChange}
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
                        <span className="input-group-text w-40">Line break:</span>
                        <Form property={properties.lineBreak}
                            value={lineBreak}
                            onChange={onLineBreakChange}
                        />
                        <div className="input-group-text form-button ms-1 invisible" />
                    </div>
                </div>
                <div className="col-6">
                    <div className="input-group mb-2">
                        <div className="input-group-text w-40">Start row:</div>
                        <Form property={properties.startRow}
                            value={startRow}
                            onChange={onStartRowChange}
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

export default ForEach