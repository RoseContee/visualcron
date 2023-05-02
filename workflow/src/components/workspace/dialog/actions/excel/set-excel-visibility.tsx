import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelSetExcelVisibility,
    IViewProps
} from '../../../../../lib/actions'


const SetExcelVisibility: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as ExcelSetExcelVisibility,
        props = act.props,
        [isVisible, setIsVisible] = useState(props.isVisible)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.isVisible])

    const resetLayout = () => {
        setIsVisible(props.isVisible)
    }

    const onIsVisibleChange = (value: boolean) => {
        props.isVisible = value
        act.updated = true
    }

    return (
        <div>
            <label className="form-check">
                <span className="form-check-label me-1">Is visible:</span>
                <Form property={properties.isVisible}
                    value={isVisible}
                    onChange={onIsVisibleChange}
                />
            </label>
        </div>
    )
}

export default SetExcelVisibility