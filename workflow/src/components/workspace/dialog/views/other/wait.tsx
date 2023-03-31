import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, OtherWait
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const Wait: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as OtherWait,
        data = ctrl.data,
        [hours, setHours] = useState(data.hours),
        [minutes, setMinutes] = useState(data.minutes),
        [seconds, setSeconds] = useState(data.seconds),
        [milliseconds, setMilliseconds] = useState(data.milliseconds)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setHours(data.hours)
        setMinutes(data.minutes)
        setSeconds(data.seconds)
        setMilliseconds(data.milliseconds)
    }
    
    const onHoursChange = (value: number) => {
        data.hours = value
        resetLayout()
    }
    
    const onMinutesChange = (value: number) => {
        data.minutes = value
        resetLayout()
    }
    
    const onSecondsChange = (value: number) => {
        data.seconds = value
        resetLayout()
    }
    
    const onMillisecondsChange = (value: number) => {
        data.milliseconds = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Hours:</span>
                <input type="number" className="form-control"
                    value={hours}
                    onChange={e => onHoursChange(+e.target.value)}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Minutes:</span>
                <input type="number" className="form-control"
                    value={minutes}
                    onChange={e => onMinutesChange(+e.target.value)}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-35">Seconds:</span>
                <input type="number" className="form-control"
                    value={seconds}
                    onChange={e => onSecondsChange(+e.target.value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-35">Milliseconds:</span>
                <input type="number" className="form-control"
                    value={milliseconds}
                    onChange={e => onMillisecondsChange(+e.target.value)}
                />
            </div>
        </>
    )
}
export default Wait