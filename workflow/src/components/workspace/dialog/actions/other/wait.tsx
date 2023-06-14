import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    OtherWait, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const Wait: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as OtherWait,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [hours, setHours] = useState(props.hours),
        [minutes, setMinutes] = useState(props.minutes),
        [seconds, setSeconds] = useState(props.seconds),
        [milliseconds, setMilliseconds] = useState(props.milliseconds)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setHours(props.hours)
        setMinutes(props.minutes)
        setSeconds(props.seconds)
        setMilliseconds(props.milliseconds)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Hours:</span>
                <Form property={PropertiesService.property(actionType, 'hours')}
                    value={hours}
                    onChange={(value: string) => onValueChange('hours', value)}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Minutes:</span>
                <Form property={PropertiesService.property(actionType, 'minutes')}
                    value={minutes}
                    onChange={(value: string) => onValueChange('minutes', value)}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Seconds:</span>
                <Form property={PropertiesService.property(actionType, 'seconds')}
                    value={seconds}
                    onChange={(value: string) => onValueChange('seconds', value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-35">Milliseconds:</span>
                <Form property={PropertiesService.property(actionType, 'milliseconds')}
                    value={milliseconds}
                    onChange={(value: string) => onValueChange('milliseconds', value)}
                />
            </div>
        </>
    )
}

export default Wait