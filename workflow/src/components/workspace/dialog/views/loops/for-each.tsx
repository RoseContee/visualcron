import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../components/select'
import BlockArea from '../../components/block-area'
import {
    Base, LoopsForEach,
    IBlockAreaIndex
} from '../../../../../lib/control'
import { FIELD_SEPARATORS, LINE_BREAKS } from '../../../../../lib/constants'

import IconVariables from '../../../../../assets/icons/variables.png'

interface Props {
    control: Base
}

const ForEach: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as LoopsForEach,
        data = ctrl.data,
        [x, setX] = useState(data.x),
        [column, setColumn] = useState(data.column),
        [fieldSeparator, setFieldSeparator] = useState(data.fieldSeparator),
        [textQualifier, setTextQualifier] = useState(data.textQualifier),
        [lineBreak, setLineBreak] = useState(data.lineBreak),
        [startRow, setStartRow] = useState(data.startRow),
        [bodyActivity, setBodyActivity] = useState(data.body)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data, data.body])

    const resetLayout = () => {
        setX(data.x)
        setColumn(data.column)
        setFieldSeparator(data.fieldSeparator)
        setTextQualifier(data.textQualifier)
        setLineBreak(data.lineBreak)
        setStartRow(data.startRow)
        setBodyActivity(data.body)
    }

    const onXChange = (value: string) => {
        data.x = value
        resetLayout()
    }

    const onColumnChange = (value: number) => {
        data.column = value
        resetLayout()
    }

    const onFieldSeparatorChange = (value: string) => {
        data.fieldSeparator = value
        resetLayout()
    }

    const onTextQualifierChange = (value: string) => {
        data.textQualifier = value
        resetLayout()
    }

    const onLineBreakChange = (value: string) => {
        data.lineBreak = value
        resetLayout()
    }

    const onStartRowChange = (value: number) => {
        data.startRow = value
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
                        <span className="input-group-text w-40">For each row x in:</span>
                        <input type="text" className="form-control"
                            value={x}
                            onChange={e => onXChange(e.target.value)}
                        />
                        <div className="input-group-text form-button ms-1">
                            <img src={IconVariables} className="icon" alt="Variables" />
                        </div>
                    </div>
                </div>
                <div className="col-6">
                    <div className="input-group mb-2">
                        <div className="input-group-text w-40">Use column:</div>
                        <input type="number" className="form-control"
                            value={column}
                            onChange={e => onColumnChange(+e.target.value)}
                        />
                        <div className="input-group-text form-button ms-1 invisible" />
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-6">
                    <div className="input-group mb-2">
                        <span className="input-group-text w-40">Field separator:</span>
                        <Select className="form-control border-0 p-0"
                            options={FIELD_SEPARATORS}
                            value={fieldSeparator}
                            onChange={onFieldSeparatorChange}
                        />
                        <div className="input-group-text form-button ms-1 invisible" />
                    </div>
                </div>
                <div className="col-6">
                    <div className="input-group mb-2">
                        <div className="input-group-text w-40">Text qualifier:</div>
                        <input type="text" className="form-control"
                            value={textQualifier}
                            onChange={e => onTextQualifierChange(e.target.value)}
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
                        <Select className="form-control border-0 p-0"
                            options={LINE_BREAKS}
                            value={lineBreak}
                            onChange={onLineBreakChange}
                        />
                        <div className="input-group-text form-button ms-1 invisible" />
                    </div>
                </div>
                <div className="col-6">
                    <div className="input-group mb-2">
                        <div className="input-group-text w-40">Start row:</div>
                        <input type="number" className="form-control"
                            value={startRow}
                            onChange={e => onStartRowChange(+e.target.value)}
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
export default ForEach