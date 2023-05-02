import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelCellUnmergeCells,
    IViewProps
} from '../../../../../lib/actions'


const UnmergeCells: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as ExcelCellUnmergeCells,
        props = act.props,
        [source, setSource] = useState(props.source)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.source])

    const resetLayout = () => {
        setSource(props.source)
    }

    const onSourceChange = (value: string) => {
        props.source = value
        act.updated = true
        act.ForceRedering()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group">
                <span className="input-group-text me-1">Source:</span>
                <Form property={properties.source}
                    value={source}
                    onChange={onSourceChange}
                />
            </div>
        </>
    )
}

export default UnmergeCells