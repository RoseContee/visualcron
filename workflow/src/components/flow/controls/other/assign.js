import React from 'react'
import CollapsedView from '../collapsed'

export default function App({ control, collapsed }) {
    if (collapsed) {
        return <CollapsedView />
    }
    return (
        <>
            <div className="input-group">
                <input type="text" className="form-control assign-control px-1"
                    placeholder="To"
                />
                <span className="input-group-text px-1">=</span>
                <input type="text" className="form-control assign-control px-1"
                    placeholder="Enter a VB expression"
                />
            </div>
        </>
    )
}