import React from 'react'
import CollapsedView from '../collapsed'

export default function App({ control, collapsed }) {
    if (collapsed) {
        return <CollapsedView />
    }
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