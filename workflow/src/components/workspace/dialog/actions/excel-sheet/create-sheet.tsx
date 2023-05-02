import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelSheetCreateSheet,
    IViewProps
} from '../../../../../lib/actions'


const CreateSheet: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as ExcelSheetCreateSheet,
        props = act.props,
        [sheet, setSheet] = useState(props.sheet)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.sheet])

    const resetLayout = () => {
        setSheet(props.sheet)
    }

    const onSheetChange = (value: string) => {
        props.sheet = value
        act.updated = true
        act.ForceRedering()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group">
                <span className="input-group-text me-1">Sheet:</span>
                <Form property={properties.sheet}
                    value={sheet}
                    onChange={onSheetChange}
                />
            </div>
        </>
    )
}

export default CreateSheet