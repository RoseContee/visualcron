import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    LoopsGoTo,
    IViewProps
} from '../../../../../lib/actions'


const GoTo: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as LoopsGoTo,
        props = act.props,
        [labelName, setLabelName] = useState(props.labelName)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.labelName])

    const resetLayout = () => {
        setLabelName(props.labelName)
    }

    const onLabelNameChange = (value: string) => {
        props.labelName = value
        act.updated = true
    }

    return (
        <div className="input-group">
            <span className="input-group-text me-1">Label:</span>
            <Form property={properties.labelName}
                value={labelName}
                onChange={onLabelNameChange}
            />
        </div>
    )
}

export default GoTo