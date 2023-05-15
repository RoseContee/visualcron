import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    OtherWait,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'


const Wait: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as OtherWait,
        props = act.props,
        [hours, setHours] = useState(props.hours),
        [minutes, setMinutes] = useState(props.minutes),
        [seconds, setSeconds] = useState(props.seconds),
        [milliseconds, setMilliseconds] = useState(props.milliseconds)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['hours', 'minutes', 'seconds', 'milliseconds'].includes(updating.which)
                && action.index === selectedAction
            ) {
                resetLayout()
                updatingProperty(null)
            }
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.hours, props.minutes, props.seconds, props.milliseconds])

    const resetLayout = () => {
        setHours(props.hours)
        setMinutes(props.minutes)
        setSeconds(props.seconds)
        setMilliseconds(props.milliseconds)
    }
    
    const onHoursChange = (value: number) => {
        props.hours = value
        resetLayout()
    }
    
    const onMinutesChange = (value: number) => {
        props.minutes = value
        resetLayout()
    }
    
    const onSecondsChange = (value: number) => {
        props.seconds = value
        resetLayout()
    }
    
    const onMillisecondsChange = (value: number) => {
        props.milliseconds = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Hours:</span>
                <Form property={properties.hours}
                    value={hours}
                    onChange={onHoursChange}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Minutes:</span>
                <Form property={properties.minutes}
                    value={minutes}
                    onChange={onMinutesChange}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Seconds:</span>
                <Form property={properties.seconds}
                    value={seconds}
                    onChange={onSecondsChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-35">Milliseconds:</span>
                <Form property={properties.milliseconds}
                    value={milliseconds}
                    onChange={onMillisecondsChange}
                />
            </div>
        </>
    )
}

export default Wait