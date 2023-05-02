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
        [label, setLabel] = useState(props.label)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.label])

    const resetLayout = () => {
        setLabel(props.label)
    }

    const onLabelChange = (value: string) => {
        props.label = value
        act.updated = true
    }

    return (
        <div className="input-group">
            <span className="input-group-text me-1">Label:</span>
            <Form property={properties.label}
                value={label}
                onChange={onLabelChange}
            />
        </div>
    )
}

export default GoTo