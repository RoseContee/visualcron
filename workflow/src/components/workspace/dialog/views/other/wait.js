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
                    value={hours} onChange={({ target: { value } }) => onChange('hours', value)}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-50 pe-1">Minutes:</span>
                <input type="text" className="form-control"
                    value={minutes} onChange={({ target: { value } }) => onChange('minutes', value)}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-50 pe-1">Seconds:</span>
                <input type="text" className="form-control"
                    value={seconds} onChange={({ target: { value } }) => onChange('seconds', value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-50 pe-1">Milliseconds:</span>
                <input type="text" className="form-control"
                    value={milliseconds} onChange={({ target: { value } }) => onChange('milliseconds', value)}
                />
            </div>
        </>
    )
}