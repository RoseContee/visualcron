import React from 'react'
import CollapsedView from '../collapsed'

export default function App({ control, collapsed }) {
    if (collapsed) {
        return <CollapsedView />
    }
    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text pe-1">Label:</span>
                <select className="form-control">
                </select>
            </div>
        </>
    )
}