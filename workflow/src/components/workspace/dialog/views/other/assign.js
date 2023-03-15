import React from 'react'

export default function App({ data }) {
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