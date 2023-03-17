import React, { useState } from 'react'

export default function App({ data }) {
    const [hours, setHours] = useState(data.hours),
        [minutes, setMinutes] = useState(data.minutes),
        [seconds, setSeconds] = useState(data.seconds),
        [milliseconds, setMilliseconds] = useState(data.milliseconds)

    const onChange = (which, value) => {
        data.UpdateValue(which, value)
        if (which === 'hours') setHours(value)
        else if (which === 'minutes') setMinutes(value)
        else if (which === 'seconds') setSeconds(value)
        else if (which === 'milliseconds') setMilliseconds(value)
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-50 pe-1">Hours:</span>
                <input type="text" className="form-control"
                    value={hours} onChange={e => onChange('hours', e.target.value)}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-50 pe-1">Minutes:</span>
                <input type="text" className="form-control"
                    value={minutes} onChange={e => onChange('minutes', e.target.value)}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-50 pe-1">Seconds:</span>
                <input type="text" className="form-control"
                    value={seconds} onChange={e => onChange('seconds', e.target.value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-50 pe-1">Milliseconds:</span>
                <input type="text" className="form-control"
                    value={milliseconds} onChange={e => onChange('milliseconds', e.target.value)}
                />
            </div>
        </>
    )
}