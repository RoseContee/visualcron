import React from 'react'

export default function App({ data }) {
    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text w-50 pe-1">Hours:</span>
                <input type="text" className="form-control" />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-50 pe-1">Minutes:</span>
                <input type="text" className="form-control" />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-50 pe-1">Seconds:</span>
                <input type="text" className="form-control" />
            </div>
            <div className="input-group">
                <span className="input-group-text w-50 pe-1">Milliseconds:</span>
                <input type="text" className="form-control" />
            </div>
        </>
    )
}