import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelSetExcelInteractivity,
    IViewProps
} from '../../../../../lib/actions'


const SetExcelInteractivity: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as ExcelSetExcelInteractivity,
        props = act.props,
        [isInteractive, setIsInteractive] = useState(props.isInteractive)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.isInteractive])

    const resetLayout = () => {
        setIsInteractive(props.isInteractive)
    }

    const onIsInteractiveChange = (value: boolean) => {
        props.isInteractive = value
        act.updated = true
    }

    return (
        <div>
            <label className="form-check">
                <span className="form-check-label me-1">Is interactive:</span>
                <Form property={properties.isInteractive}
                    value={isInteractive}
                    onChange={onIsInteractiveChange}
                />
            </label>
        </div>
    )
}

export default SetExcelInteractivity