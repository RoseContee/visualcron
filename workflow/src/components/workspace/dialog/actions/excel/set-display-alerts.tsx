import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ExcelSetDisplayAlerts, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const SetDisplayAlerts: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ExcelSetDisplayAlerts,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [displayAlerts, setDisplayAlerts] = useState(props.displayAlerts)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setDisplayAlerts(props.displayAlerts)
    }

    const onValueChange = (key: string, value: boolean) => {
        act.SetProp(key, value)
    }

    return (
        <div>
            <label className="form-check">
                <span className="form-check-label me-1">Display alerts:</span>
                <Form property={PropertiesService.property(actionType, 'displayAlerts')}
                    value={displayAlerts}
                    onChange={(value: boolean) => onValueChange('displayAlerts', value)}
                />
            </label>
        </div>
    )
}

export default SetDisplayAlerts