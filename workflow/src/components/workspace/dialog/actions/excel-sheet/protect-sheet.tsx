import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelSheetProtectSheet,
    IViewProps
} from '../../../../../lib/actions'


const ProtectSheet: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as ExcelSheetProtectSheet,
        props = act.props,
        [sheet, setSheet] = useState(props.sheet),
        [password, setPassword] = useState(props.password)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.sheet, props.password])

    const resetLayout = () => {
        setSheet(props.sheet)
        setPassword(props.password)
    }

    const onSheetChange = (value: string) => {
        props.sheet = value
        act.updated = true
        act.ForceRedering()
    }

    const onPasswordChange = (value: string) => {
        props.password = value
        act.updated = true
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-20">Sheet:</span>
                <Form property={properties.sheet}
                    value={sheet}
                    onChange={onSheetChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-20">Password:</span>
                <Form property={properties.password}
                    value={password}
                    onChange={onPasswordChange}
                />
            </div>
        </>
    )
}

export default ProtectSheet